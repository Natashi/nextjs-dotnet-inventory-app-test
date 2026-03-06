using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WarehouseApi.DTO;
using WarehouseApi.Exceptions;
using WarehouseApi.Models;

namespace WarehouseApi.Services;

[AutoConstructor]
public partial class OrderService {
	private readonly WarehouseContext _warehouseContext;
	
	// --------------------------------------------------
	
	public async Task<List<Order>> CheckoutOrderAsync(OrderDTO orderDto) {
		using var transaction = await _warehouseContext.Database.BeginTransactionAsync();
		
		try {
			var orders = new List<Order>();
			
			var stockIds = orderDto.Items.Select(i => i.StockId).ToList();
			var stocks = await _warehouseContext.ProductStocks
				.Include(s => s.Product)
				.Where(s => stockIds.Contains(s.Id))
				.ToDictionaryAsync(s => s.Id);
			
			foreach (var item in orderDto.Items) {
				var stock = stocks.GetValueOrDefault(item.StockId);
				if (stock == null) {
					throw new ProblemException(
						new ProblemDetails {
							Status = StatusCodes.Status404NotFound,
							Title = "Stock not found",
							Detail = $"Item {item.StockId} does not exist",
						});
				}
				
				if (!stock.Available) {
					throw new ProblemException(
						new ProblemDetails {
							Status = StatusCodes.Status400BadRequest,
							Title = "Item unavailable",
							Detail = $"Item {item.StockId} cannot be purchased",
						});
				}
				
				if (item.Amount <= 0 || stock.Amount < item.Amount) {
					throw new ProblemException(
						new ProblemDetails {
							Status = StatusCodes.Status400BadRequest,
							Title = "Invalid quantity",
							Detail = $"Cannot order {item.Amount} units of item {item.StockId}",
						});
				}
				
				// Update stock amount
				stock.Amount -= item.Amount;
				
				// Create order
				orders.Add(
					new Order {
						StockId = item.StockId,
						Amount = item.Amount,
						PricePerUnit = stock.PricePerUnit,
					});
			}

			_warehouseContext.Orders.AddRange(orders);
			await _warehouseContext.SaveChangesAsync();

			var orderLogs = orders.Select(
				o => new OrderHistory {
					OrderId = o.Id,
				}).ToList();
			_warehouseContext.OrderHistories.AddRange(orderLogs);
			
			await _warehouseContext.SaveChangesAsync();
			await transaction.CommitAsync();
			
			return orders;
		}
		catch {
			await transaction.RollbackAsync();
			throw;
		}
	}
	
	public async Task<bool> ValidateStockAvailabilityAsync(OrderDTO orderDto) {
		var stockIds = orderDto.Items.Select(i => i.StockId).ToList();
		var stocks = await _warehouseContext.ProductStocks
			.Include(s => s.Product)
			.Where(s => stockIds.Contains(s.Id))
			.ToDictionaryAsync(s => s.Id);
		
		foreach (var item in orderDto.Items) {
			var stock = stocks.GetValueOrDefault(item.StockId);
			
			if (stock == null || !stock.Available || stock.Amount < item.Amount) {
				return false;
			}
		}
		
		return true;
	}

	public async Task<List<OrderHistory>> GetOrderHistoryAsync() {
		return await _warehouseContext.OrderHistories
			.Include(h => h.Order)
			.ThenInclude(o => o.Stock)
			.ThenInclude(o => o.Product)
			.AsSplitQuery()
			.OrderByDescending(h => h.DateOrder)
			.ToListAsync();
	}
}

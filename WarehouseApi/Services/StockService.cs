using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.EntityFrameworkCore;

using WarehouseApi.Models;

namespace WarehouseApi.Services;

[AutoConstructor]
public partial class StockService {
	private readonly WarehouseContext _warehouseContext;

	// --------------------------------------------------

	public async Task<List<ProductStock>> GetStocks(int productId) {
		return await _warehouseContext.Products
			.Include(p => p.ProductStocks)
			.Where(p => p.Id == productId)
			.SelectMany(p => p.ProductStocks)
			.OrderBy(s => s.DateCreated)
			.ToListAsync();
	}

	public async Task<ProductStock?> GetStock(int productId, int stockId) {
		return await _warehouseContext.ProductStocks
			.FirstOrDefaultAsync(s => s.ProductId == productId && s.Id == stockId);
	}

	public async Task<ProductStock?> GetStock(int stockId) {
		return await _warehouseContext.ProductStocks
			.Include(s => s.Product)
			.FirstOrDefaultAsync(s => s.Id == stockId);
	}

	public async Task<ProductStock> CreateStock(ProductStock stock) {
		await _warehouseContext.ProductStocks.AddAsync(stock);
		await _warehouseContext.SaveChangesAsync();

		return stock;
	}

	public async Task<ProductStock> EditStock(ProductStock stock) {
		_warehouseContext.ProductStocks.Update(stock);
		await _warehouseContext.SaveChangesAsync();

		return stock;
	}

	public async Task DeleteStock(ProductStock stock) {
		_warehouseContext.ProductStocks.Remove(stock);
		await _warehouseContext.SaveChangesAsync();
	}

	public ModelStateDictionary ValidateStock(ProductStock stock) {
		var modelState = new ModelStateDictionary();

		if (stock.Amount < 0) {
			modelState.AddModelError(
				nameof(stock.Amount),
				"Amount cannot be negative");
		}
		if (stock.PricePerUnit < 0) {
			modelState.AddModelError(
				nameof(stock.PricePerUnit),
				"Price per unit cannot be negative");
		}

		return modelState;
	}
}

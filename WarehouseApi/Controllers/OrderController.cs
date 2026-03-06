using Microsoft.AspNetCore.Mvc;
using WarehouseApi.DTO;
using WarehouseApi.Services;

namespace WarehouseApi.Controllers;

[AutoConstructor]
[ApiController]
[Route("api/orders")]
public partial class OrderController : ControllerBase {
	private readonly OrderService _orderService;
	
	// --------------------------------------------------
	
	[HttpPost("checkout")]
	public async Task<IActionResult> CheckoutOrder([FromBody] OrderDTO orderDto) {
		var orders = await _orderService.CheckoutOrderAsync(orderDto);
		return Ok(orders.Count);
	}
	
	[HttpPost("validate")]
	public async Task<IActionResult> ValidateOrder([FromBody] OrderDTO orderDto) {
		var isValid = await _orderService.ValidateStockAvailabilityAsync(orderDto);
		return Ok(isValid);
	}

	[HttpGet("history")]
	public async Task<IActionResult> GetOrderHistory() {
		var history = await _orderService.GetOrderHistoryAsync();

		var result = history
			.Select(
				o => new OrderHistoryDTO {
					OrderId = o.OrderId,
					DatePurchase = o.DateOrder,
					ProductId = o.Order.Stock.ProductId,
					StockId = o.Order.StockId,
					Sku = o.Order.Stock.Product.Sku,
					Name = o.Order.Stock.Product.Name,
					Amount = o.Order.Amount,
					PricePerUnit = o.Order.Stock.PricePerUnit,
				})
			.ToList();

		return Ok(result);
	}
}

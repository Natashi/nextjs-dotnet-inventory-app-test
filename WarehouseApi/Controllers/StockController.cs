using EntityFramework.Exceptions.Common;

using Microsoft.AspNetCore.Mvc;

using WarehouseApi.DTO;
using WarehouseApi.Extensions;
using WarehouseApi.Models;
using WarehouseApi.Services;

namespace WarehouseApi.Controllers;

[AutoConstructor]
[ApiController]
[Route("api/products/{productId:int}/stocks")]
public partial class StockController : ControllerBase {
	private readonly ProductService _productService;
	private readonly StockService _stockService;

	// --------------------------------------------------

	public static ProblemDetails StockNotFoundProblem(int id) =>
		new() {
			Status = StatusCodes.Status404NotFound,
			Title = "Product stock not found",
			Detail = $"Stock id {id} not found",
		};

	// --------------------------------------------------

	[HttpGet]
	public async Task<IActionResult> GetProductStocks(int productId) {
		var product = await _productService.GetProduct(productId);
		if (product == null) {
			return this.ProblemResult(ProductController.ProductNotFoundProblem(productId));
		}
		
		var stock = await _stockService.GetStocks(productId);

		var result = stock
			.Select(
				s => new StockDTO {
					Id = s.Id,
					Description = s.Description,
					Amount = s.Amount,
					PricePerUnit = s.PricePerUnit,
					DateCreated = s.DateCreated,
					Available = s.Available,
				})
			.ToList();

		return Ok(result);
	}

	[HttpGet("/api/stocks/{stockId:int}")]
	public async Task<IActionResult> GetStockById(int stockId) {
		var stock = await _stockService.GetStock(stockId);
		if (stock == null) {
			return this.ProblemResult(StockNotFoundProblem(stockId));
		}

		var product = stock.Product;

		return Ok(
			new ProductDTO {
				Id = product.Id,
				Sku = product.Sku,
				Name = product.Name,
				Description = product.Description,
				DateCreated = product.DateCreated,
				Stocks = [
					new StockDTO {
						Id = stock.Id,
						Description = stock.Description,
						ThumbnailUrl = stock.ThumbnailUrl,
						Amount = stock.Amount,
						PricePerUnit = stock.PricePerUnit,
						DateCreated = stock.DateCreated,
						Available = stock.Available,
					},
				],
			});
	}

	[HttpGet("{stockId:int}")]
	public async Task<IActionResult> GetStock(int productId, int stockId) {
		var product = await _productService.GetProduct(productId);
		if (product == null) {
			return this.ProblemResult(ProductController.ProductNotFoundProblem(productId));
		}
		
		var stock = await _stockService.GetStock(productId, stockId);
		if (stock == null) {
			return this.ProblemResult(StockNotFoundProblem(stockId));
		}

		return Ok(
			new StockDTO {
				Id = stock.Id,
				Description = stock.Description,
				ThumbnailUrl = stock.ThumbnailUrl,
				Amount = stock.Amount,
				PricePerUnit = stock.PricePerUnit,
				DateCreated = stock.DateCreated,
				Available = stock.Available,
			});
	}

	[HttpPost]
	public async Task<IActionResult> CreateStock(int productId, StockCreateDTO dto) {
		var stock = new ProductStock {
			ProductId = productId,
			Description = dto.Description,
			ThumbnailUrl = dto.ThumbnailUrl,
			Amount = dto.Amount,
			PricePerUnit = dto.PricePerUnit,
			Available = dto.Available ?? true,
		};

		var validate = _stockService.ValidateStock(stock);
		if (!validate.IsValid) {
			return ValidationProblem(validate);
		}

		try {
			await _stockService.CreateStock(stock);

			return this.CreatedObj(stock.Id);
		}
		catch (ReferenceConstraintException ex) {
			if (ex.ConstraintName == "IX_ProductStocks_ProductId") {
				return Problem(
					statusCode: StatusCodes.Status400BadRequest,
					title: "Stock create failed",
					detail: "Invalid product ID");
			}
			throw;
		}
	}

	[HttpPut("{stockId:int}")]
	public async Task<IActionResult> UpdateStock(
		int productId, int stockId, 
		StockEditDTO dto
	) {
		var product = await _productService.GetProduct(productId);
		if (product == null) {
			return this.ProblemResult(ProductController.ProductNotFoundProblem(productId));
		}

		var stock = await _stockService.GetStock(productId, stockId);
		if (stock == null) {
			return this.ProblemResult(StockNotFoundProblem(stockId));
		}

		stock.Description = dto.Description ?? stock.Description;
		stock.ThumbnailUrl = dto.ThumbnailUrl ?? stock.ThumbnailUrl;
		stock.Amount = dto.Amount ?? stock.Amount;
		stock.PricePerUnit = dto.PricePerUnit ?? stock.PricePerUnit;
		stock.Available = dto.Available ?? stock.Available;

		var validate = _stockService.ValidateStock(stock);
		if (!validate.IsValid) {
			return ValidationProblem(validate);
		}

		await _productService.EditProduct(product);

		return Ok();
	}

	[HttpDelete("{stockId:int}")]
	public async Task<IActionResult> DeleteStock(int productId, int stockId) {
		var product = await _productService.GetProduct(productId);
		if (product == null) {
			return this.ProblemResult(ProductController.ProductNotFoundProblem(productId));
		}

		var stock = await _stockService.GetStock(productId, stockId);
		if (stock == null) {
			return this.ProblemResult(StockNotFoundProblem(stockId));
		}

		await _productService.DeleteProduct(product);

		return Ok();
	}
}

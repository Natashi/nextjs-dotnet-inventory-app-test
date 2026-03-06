using EntityFramework.Exceptions.Common;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

using WarehouseApi.DTO;
using WarehouseApi.Extensions;
using WarehouseApi.Models;
using WarehouseApi.Services;

namespace WarehouseApi.Controllers;

[AutoConstructor]
[ApiController]
[Route("api/products")]
public partial class ProductController : ControllerBase {
	private readonly ProductService _productService;
	
	// --------------------------------------------------

	public static ProblemDetails ProductNotFoundProblem(int id) =>
		new() {
			Status = StatusCodes.Status404NotFound,
			Title = "Product not found",
			Detail = $"Product id {id} not found",
		};
	
	// --------------------------------------------------

	[HttpGet]
	public async Task<IActionResult> GetAllProducts(
		[FromQuery] ProductSearchDTO search
	) {
		var products = await _productService.GetAllProducts(
			search: search, withStock: true);

		var result = products.Select(
			p => new ProductDTO {
				Id = p.Id,
				Sku = p.Sku,
				Name = p.Name,
				Description = p.Description,
				DateCreated = p.DateCreated,
				Stocks = p.ProductStocks
					.Select(
						s => new StockDTO {
							Id = s.Id,
							Description = s.Description,
							Amount = s.Amount,
							PricePerUnit = s.PricePerUnit,
							DateCreated = s.DateCreated,
							Available = s.Available,
						})
					.ToList(),
			});

		return Ok(result);
	}

	[HttpGet("{id:int}")]
	public async Task<IActionResult> GetProduct(int id) {
		var product = await _productService.GetProduct(id);
		if (product == null) {
			return this.ProblemResult(ProductNotFoundProblem(id));
		}

		return Ok(
			new ProductDTO {
				Id = product.Id,
				Sku = product.Sku,
				Name = product.Name,
				Description = product.Description,
				DateCreated = product.DateCreated,
				Stocks = product.ProductStocks
					.Select(
						s => new StockDTO {
							Id = s.Id,
							Description = s.Description,
							ThumbnailUrl = s.ThumbnailUrl,
							Amount = s.Amount,
							PricePerUnit = s.PricePerUnit,
							DateCreated = s.DateCreated,
							Available = s.Available,
						})
					.ToList(),
			});
	}

	[HttpPost]
	public async Task<IActionResult> CreateProduct(ProductCreateDTO dto) {
		var product = new Product {
			Sku = dto.Sku,
			Name = dto.Name,
			Description = dto.Description,
		};

		try {
			await _productService.CreateProduct(product);

			return this.CreatedObj(product.Id);
		}
		catch (UniqueConstraintException ex) {
			if (ex.ConstraintName == "IX_Products_Sku") {
				return Problem(
					statusCode: StatusCodes.Status400BadRequest,
					title: "Product create failed",
					detail: "Duplicate SKU");
			}
			throw;
		}
	}

	[HttpPut("{id:int}")]
	public async Task<IActionResult> UpdateProduct(int id, ProductUpdateDTO dto) {
		var product = await _productService.GetProduct(id);
		if (product == null) {
			return this.ProblemResult(ProductNotFoundProblem(id));
		}

		product.Sku = dto.Sku ?? product.Sku;
		product.Name = dto.Name ?? product.Name;
		product.Description = dto.Description ?? product.Description;

		try {
			await _productService.EditProduct(product);

			return Ok();
		}
		catch (UniqueConstraintException ex) {
			if (ex.ConstraintName == "IX_Products_Sku") {
				return Problem(
					statusCode: StatusCodes.Status400BadRequest,
					title: "Product create failed",
					detail: "Duplicate SKU");
			}
			throw;
		}
	}

	[HttpDelete("{id:int}")]
	public async Task<IActionResult> DeleteProduct(int id) {
		var product = await _productService.GetProduct(id);
		if (product == null) {
			return this.ProblemResult(ProductNotFoundProblem(id));
		}

		await _productService.DeleteProduct(product);

		return Ok();
	}
}

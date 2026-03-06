using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.EntityFrameworkCore;

using WarehouseApi.DTO;
using WarehouseApi.Extensions;
using WarehouseApi.Models;

namespace WarehouseApi.Services;

[AutoConstructor]
public partial class ProductService {
	private readonly WarehouseContext _warehouseContext;

	// --------------------------------------------------
	
	public async Task<List<Product>> GetAllProducts(
		ProductSearchDTO? search = null,
		bool withStock = false
	) {
		var query = _warehouseContext.Products.AsQueryable();
		if (withStock) {
			query = query.Include(p => p.ProductStocks);
		}

		if (!string.IsNullOrWhiteSpace(search?.Name)) {
			var name = search.Name.Trim();
			query = query.Where(p => p.Name.Contains(name));
		}
		if (!string.IsNullOrWhiteSpace(search?.Sku)) {
			var sku = search.Sku.Trim();
			query = query.Where(p => p.Sku.Contains(sku));
		}

		return await query.ToListAsync();
	}

	public async Task<Product?> GetProduct(int id) {
		return await _warehouseContext.Products
			.Include(p => p.ProductStocks)
			.FirstOrDefaultAsync(p => p.Id == id);
	}

	public async Task<Product> CreateProduct(Product product) {
		await _warehouseContext.Products.AddAsync(product);
		await _warehouseContext.SaveChangesAsync();
		
		return product;
	}

	public async Task<Product> EditProduct(Product product) {
		_warehouseContext.Products.Update(product);
		await _warehouseContext.SaveChangesAsync();
		
		return product;
	}
	
	public async Task DeleteProduct(Product product) {
		_warehouseContext.Products.Remove(product);
		await _warehouseContext.SaveChangesAsync();
	}
}

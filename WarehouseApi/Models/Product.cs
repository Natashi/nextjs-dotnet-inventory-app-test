using System.ComponentModel.DataAnnotations;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace WarehouseApi.Models;

public class Product {
	public int Id { get; set; }

	[MaxLength(128)]
	public string Sku { get; set; } = null!;

	[MaxLength(512)]
	public string Name { get; set; } = null!;

	[MaxLength(10000)]
	public string? Description { get; set; }
	
	public DateTime DateCreated { get; set; }

	public List<ProductStock> ProductStocks { get; set; } = [];
}

internal class ProductEntityConfiguration : IEntityTypeConfiguration<Product> {
	public void Configure(EntityTypeBuilder<Product> enti) {
		enti.HasIndex(e => e.Sku)
			.IsUnique();

		enti.Property(e => e.DateCreated)
			.HasDefaultValueSql("getutcdate()");

		enti.HasMany(e => e.ProductStocks)
			.WithOne(e => e.Product)
			.HasForeignKey(e => e.ProductId);
	}
}

using System.ComponentModel.DataAnnotations;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace WarehouseApi.Models;

public class ProductStock {
	public int Id { get; set; }

	public int ProductId { get; set; }
	public Product Product { get; set; } = null!;

	[MaxLength(10000)]
	public string? Description { get; set; }

	[MaxLength(512)]
	public string? ThumbnailUrl { get; set; }

	public int Amount { get; set; }
	public decimal PricePerUnit { get; set; }
	public bool Available { get; set; }

	public DateTime DateCreated { get; set; }
}

internal class ProductStockEntityConfiguration : IEntityTypeConfiguration<ProductStock> {
	public void Configure(EntityTypeBuilder<ProductStock> enti) {
		enti.Property(e => e.PricePerUnit)
			.HasPrecision(19, 6);

		enti.Property(e => e.DateCreated)
			.HasDefaultValueSql("getutcdate()");
	}
}
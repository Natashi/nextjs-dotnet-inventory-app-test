using System.ComponentModel.DataAnnotations.Schema;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace WarehouseApi.Models;

public class Order {
	public int Id { get; set; }

	public int StockId { get; set; }
	public ProductStock Stock { get; set; } = null!;
	
	public int Amount { get; set; }
	public decimal PricePerUnit { get; set; }
	
	[NotMapped]
	public decimal TotalPrice => Amount * PricePerUnit;
	
	public DateTime DatePurchased { get; set; }
	
	public List<OrderHistory> History { get; set; } = [];
}

internal class OrderEntityConfiguration : IEntityTypeConfiguration<Order> {
	public void Configure(EntityTypeBuilder<Order> enti) {
		enti.Property(e => e.DatePurchased)
			.HasDefaultValueSql("getutcdate()");
		
		enti.HasOne(e => e.Stock)
			.WithMany()
			.HasForeignKey(e => e.StockId)
			.OnDelete(DeleteBehavior.ClientCascade);

		enti.Property(e => e.PricePerUnit)
			.HasPrecision(19, 6);
		
		enti.HasMany(e => e.History)
			.WithOne(e => e.Order)
			.HasForeignKey(e => e.OrderId);
	}
}
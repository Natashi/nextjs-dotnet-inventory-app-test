using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace WarehouseApi.Models;

public class OrderHistory {
	public int OrderId { get; set; }
	public Order Order { get; set; } = null!;

	public DateTime DateOrder { get; set; }
}

internal class OrderHistoryEntityConfiguration : IEntityTypeConfiguration<OrderHistory> {
	public void Configure(EntityTypeBuilder<OrderHistory> enti) {
		enti.HasKey(e => new { e.OrderId, e.DateOrder });

		enti.HasOne(e => e.Order)
			.WithMany(o => o.History)
			.HasForeignKey(e => e.OrderId);

		enti.Property(e => e.DateOrder)
			.HasDefaultValueSql("getutcdate()");
	}
}

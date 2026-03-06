using EntityFramework.Exceptions.SqlServer;

using Microsoft.EntityFrameworkCore;

namespace WarehouseApi.Models;

public class WarehouseContext : DbContext {
	public WarehouseContext() {}
	public WarehouseContext(DbContextOptions<WarehouseContext> options) : base(options) { }

	protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder) {
		optionsBuilder.UseExceptionProcessor();
	}

	protected override void OnModelCreating(ModelBuilder modelBuilder) {
		modelBuilder.ApplyConfigurationsFromAssembly(typeof(WarehouseContext).Assembly);

		base.OnModelCreating(modelBuilder);
	}

	// --------------------------------------------------

	public DbSet<Product> Products { get; set; } = null!;
	public DbSet<ProductStock> ProductStocks { get; set; } = null!;
	public DbSet<Order> Orders { get; set; } = null!;
	public DbSet<OrderHistory> OrderHistories { get; set; } = null!;
}

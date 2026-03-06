namespace WarehouseApi.DTO;

public class OrderHistoryDTO {
	public int OrderId { get; set; }
	public DateTime DatePurchase { get; set; }

	public int ProductId { get; set; }
	public int StockId { get; set; }

	public string Sku { get; set; } = null!;
	public string Name { get; set; } = null!;

	public int Amount { get; set; }
	public decimal PricePerUnit { get; set; }
}

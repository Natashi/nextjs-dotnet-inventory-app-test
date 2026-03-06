namespace WarehouseApi.DTO;

public class OrderDTO {
	public List<OrderStockDTO> Items { get; set; } = null!;
}

public class OrderStockDTO {
	public int StockId { get; set; }
	public int Amount { get; set; }
}

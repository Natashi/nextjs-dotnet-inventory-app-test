using System.ComponentModel.DataAnnotations;

namespace WarehouseApi.DTO;

public class StockDTO {
	public int Id { get; set; }

	public string? Description { get; set; }
	public string? ThumbnailUrl { get; set; }

	public int Amount { get; set; }
	public decimal PricePerUnit { get; set; }
	public bool Available { get; set; }

	public DateTime DateCreated { get; set; }
}

public class StockCreateDTO {
	[MaxLength(10000)]
	public string? Description { get; set; }

	[MaxLength(512)]
	public string? ThumbnailUrl { get; set; }

	public int Amount { get; set; }
	public decimal PricePerUnit { get; set; }
	public bool? Available { get; set; }
}

public class StockEditDTO {
	[MaxLength(10000)]
	public string? Description { get; set; }

	[MaxLength(512)]
	public string? ThumbnailUrl { get; set; }

	public int? Amount { get; set; }
	public decimal? PricePerUnit { get; set; }
	public bool? Available { get; set; }
}
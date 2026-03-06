using System.ComponentModel.DataAnnotations;

namespace WarehouseApi.DTO;

public class ProductDTO {
	public int Id { get; set; }

	public string Sku { get; set; } = null!;

	public string Name { get; set; } = null!;
	public string? Description { get; set; }

	public DateTime DateCreated { get; set; }
	
	public List<StockDTO>? Stocks { get; set; }
}

public class ProductSearchDTO {
	[MaxLength(512)]
	public string? Name { get; set; }

	[MaxLength(128)]
	public string? Sku { get; set; }
}

public class ProductCreateDTO {
	[MaxLength(128)]
	public string Sku { get; set; } = null!;

	[MaxLength(512)]
	public string Name { get; set; } = null!;

	[MaxLength(10000)]
	public string? Description { get; set; }
}

public class ProductUpdateDTO {
	[MaxLength(128)]
	public string? Sku { get; set; } = null!;

	[MaxLength(512)]
	public string? Name { get; set; }

	[MaxLength(10000)]
	public string? Description { get; set; }
}
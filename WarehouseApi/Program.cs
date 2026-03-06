using System.Text;
using System.Text.Json;

using Microsoft.AspNetCore.Mvc.Formatters;
using Microsoft.EntityFrameworkCore;

using WarehouseApi;
using WarehouseApi.Middlewares;
using WarehouseApi.Models;
using WarehouseApi.Services;

var builder = WebApplication.CreateBuilder(args);
var services = builder.Services;
var config = builder.Configuration;

// Configure database
{
	var connectionString = config.GetConnectionString("DefaultConnection");
	ArgumentNullException.ThrowIfNull(connectionString);

	services
		.AddDbContext<WarehouseContext>(
			contextOptions => {
				contextOptions.UseSqlServer(connectionString);
			});
}

{
	services.AddCors(
		options => {
			options.AddDefaultPolicy(
				corsBuilder => {
					corsBuilder
						.AllowAnyOrigin()
						.AllowAnyMethod()
						.AllowAnyHeader();
				});
		});
}

services.AddProblemDetails();
services.AddExceptionHandler<ExceptionHandlerMiddleware>();

services
	.AddScoped<ProductService>()
	.AddScoped<StockService>()
	.AddScoped<OrderService>();

services
	.AddControllers(
		options => {
			options.OutputFormatters.RemoveType<HttpNoContentOutputFormatter>();

			// https://stackoverflow.com/a/42214435
			var stringFormatter = options.OutputFormatters
				.OfType<StringOutputFormatter>()
				.FirstOrDefault();
			if (stringFormatter != null) {
				options.OutputFormatters.RemoveType<StringOutputFormatter>();
				options.OutputFormatters.Add(stringFormatter);
			}
		});

services.AddMemoryCache();
services.AddHttpContextAccessor();
services.AddHttpClient();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
services.AddOpenApi("WarehouseApi-v1");

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment()) {
	app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors();

app.UseExceptionHandler();
app.UseStatusCodePages();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();

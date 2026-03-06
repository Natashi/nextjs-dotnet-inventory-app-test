using System.Text;
using System.Text.Json;

using Microsoft.AspNetCore.Mvc;

namespace WarehouseApi.Extensions;

public static class HttpExtension {
	public static async Task ReplaceBodyObj(
		this HttpResponse response,
		object newBody, JsonSerializerOptions? options = null
	) {
		var asObj = JsonSerializer.Serialize(newBody, options);
		var asBytes = Encoding.UTF8.GetBytes(asObj);

		await response.ReplaceBody(asBytes);
	}
	public static async Task ReplaceBody(this HttpResponse response, byte[] newBody) {
		response.Body.Position = 0;
		await response.Body.WriteAsync(newBody);
		response.Body.SetLength(newBody.Length);
	}
}

public static class ControllerExtensions {
	public static ObjectResult CreatedObj(this ControllerBase controller, object? value) {
		return controller.StatusCode(StatusCodes.Status201Created, value);
	}

	public static ObjectResult ProblemResult(this ControllerBase controller, ProblemDetails problem) {
		return controller.Problem(
			statusCode: problem.Status,
			title: problem.Title,
			detail: problem.Detail,
			instance: problem.Instance,
			type: problem.Type
		);
	}
}

using Microsoft.AspNetCore.Identity;

namespace WarehouseApi.Util;

public static class AspUtil {
	public static string FormatIdentityErrors(IdentityResult result) {
		return string.Join(", ", result.Errors.Select(e => $"[{e.Code}]: {e.Description}"));
	}
}

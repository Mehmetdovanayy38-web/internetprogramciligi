// Shared response helpers to enforce a consistent API contract.
export function successResponse(data, message = "OK", status = 200) {
  return Response.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
}

export function errorResponse(message = "Internal Server Error", status = 500, details = null) {
  return Response.json(
    {
      success: false,
      message,
      details,
    },
    { status }
  );
}


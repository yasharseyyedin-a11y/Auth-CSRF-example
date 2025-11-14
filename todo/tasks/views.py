from django.http import JsonResponse
from django.views.decorators.csrf import csrf_protect
from django.views.decorators.csrf import ensure_csrf_cookie

@ensure_csrf_cookie
def task_create(request):
    if request.method == "POST":
        # Process the POST data here
        return JsonResponse({"message": "Task created successfully"})
    return JsonResponse({"error": "Only POST allowed"}, status=405)

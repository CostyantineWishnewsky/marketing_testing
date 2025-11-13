# from django.shortcuts import render
from  django.http import HttpRequest,HttpResponse,JsonResponse
from django.middleware.csrf import get_token

# from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.csrf import csrf_protect
from django.views.decorators.csrf import ensure_csrf_cookie   
from django.views.decorators.http import require_POST

# from django.shortcuts import redirect


#Form Validation
# from backend.home.forms_validation import SubmitForNewsForm
from .forms_validation.SubmitForNewsForm import SubmitForNewsForm

from . import models


# @csrf_exempt
# def submite_for_news_message_store(request:HttpRequest)->JsonResponse:
#     if request.method == 'POST':
#         form=SubmitForNewsForm(request.POST)
#         if form.is_valid():
#             new_submit=models.SubmiteForNews(email=form.cleaned_data['email'],message=form.cleaned_data['message'])
#             new_submit.save()
#             # return JsonResponse({},status=201)
#             return JsonResponse({},status=201)
#             # return redirect('/success')
#             # return HttpResponse(status=301)
#             # //return redirect('')
#             # return HttpResponse({'redirect_url':'/success'},status=301)
#         #TODO change it later
#         return JsonResponse({'message':'Got error while tried to validate form'},status=403)
#         # return HttpResponse({'message':'Got error while tried to validate form'},status=403)
#     return JsonResponse({'message':'method should be post'},status=403)


# @csrf_exempt
# def get_csrf_token(request):
#     return JsonResponse({'csrfToken': get_token(request)})
@require_POST
@csrf_protect
def submite_for_news_message_store(request:HttpRequest)->JsonResponse:
    if request.method == 'POST':
        form=SubmitForNewsForm(request.POST)
        if form.is_valid():
            new_submit=models.SubmiteForNews(email=form.cleaned_data['email'],message=form.cleaned_data['message'])
            new_submit.save()
            # return JsonResponse({},status=201)
            return JsonResponse({},status=201)
            # return redirect('/success')
            # return HttpResponse(status=301)
            # //return redirect('')
            # return HttpResponse({'redirect_url':'/success'},status=301)
        #TODO change it later
        return JsonResponse({'message':'Got error while tried to validate form'},status=403)
        # return HttpResponse({'message':'Got error while tried to validate form'},status=403)
    return JsonResponse({'message':'method should be post'},status=403)


@ensure_csrf_cookie
def get_csrf_token(request):
    # return JsonResponse({"detail": "CSRF cookie set"})
    return JsonResponse({'csrfToken': get_token(request)})
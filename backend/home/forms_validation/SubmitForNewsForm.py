from django import forms

class SubmitForNewsForm(forms.Form):
    #csrf ???
    #required,string,max:255
    email = forms.EmailField(max_length=255,required=True)
    #req78red,string,max:500
    message=forms.CharField(max_length=500,required=True)
    # message =
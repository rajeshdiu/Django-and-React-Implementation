from django.contrib import admin
from .models import *


admin.site.register(CustomUser)
admin.site.register(JobModel)
admin.site.register(ApplicantModel)
from rest_framework import serializers
from .models import *
from django.contrib.auth import get_user_model
from rest_framework.exceptions import PermissionDenied


User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "password", "email", "User_Type"]
        extra_kwargs = {
            'password': {'write_only': True}
        }

class JobSerializer(serializers.ModelSerializer):
    
    user = UserSerializer(source="Created_By",read_only=True)
    
    class Meta:
        
        model = JobModel
        fields = ["id","user","Job_Title","Job_Description"]
        
   


class ApplicantSerializer(serializers.ModelSerializer):

    user = UserSerializer(source="applied_by", read_only=True)


    class Meta:

        model = ApplicantModel
        fields = ["id","user","job","Application_Title","Cover_Letter"]


class RegisterSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ['username','email','User_Type','password']
        
        extra_kwargs = {
            'password': {'write_only': True}
        }
        
    def create(self, validated_data):
        user = User.objects.create_user(
            username = validated_data["username"],
            password = validated_data["password"],  # <-- Error here
            email = validated_data["email"],
            User_Type = validated_data["User_Type"],
        )
        
        return user

    

class LoginResponseSerializer(serializers.Serializer):
    refresh = serializers.CharField()
    access = serializers.CharField()
    user = UserSerializer()
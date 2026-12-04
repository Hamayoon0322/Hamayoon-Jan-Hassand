from rest_framework.permissions import SAFE_METHODS, BasePermission


class PublicReadOnly(BasePermission):
    """Allow unauthenticated reads only; future accidental write actions stay denied."""

    def has_permission(self, request, view):
        return request.method in SAFE_METHODS

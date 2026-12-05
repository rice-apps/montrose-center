from uuid import UUID

from fastapi import APIRouter, HTTPException, Query

from app.dependencies import CatalogServiceDep
from app.schemas.catalog import Resource

router = APIRouter(prefix="/services", tags=["services"])


@router.get("", response_model=list[Resource])
def list_resources(
    service: CatalogServiceDep,
    limit: int = Query(default=10, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
):
    return service.list_resources(limit, offset)


@router.get("/{service_id}", response_model=Resource)
def get_resource(
    service_id: UUID,
    service: CatalogServiceDep,
):
    try:
        return service.get_resource(service_id)
    except LookupError:
        raise HTTPException(status_code=404, detail="Resource not found.") from None

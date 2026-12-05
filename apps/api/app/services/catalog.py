from uuid import UUID

from app.interfaces import CatalogRepositoryProtocol
from app.schemas.catalog import Resource


class CatalogService:
    def __init__(self, repository: CatalogRepositoryProtocol):
        self.repository = repository

    def list_resources(self, limit: int = 10, offset: int = 0) -> list[Resource]:
        if limit < 1 or limit > 100:
            raise ValueError("Limit must be between 1 and 100.")

        if offset < 0:
            raise ValueError("Offset cannot be negative.")

        return self.repository.list_resources(limit, offset)

    def get_resource(self, service_id: UUID) -> Resource:
        return self.repository.get_resource(service_id)

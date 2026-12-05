from uuid import UUID

from pydantic import BaseModel


class Resource(BaseModel):
    service_id: UUID
    service_name: str
    description: str | None = None
    referral_instruction: str | None = None
    target_population: str | None = None
    keywords: list[str] | None = None
    program_name: str | None = None
    is_active: bool | None = None

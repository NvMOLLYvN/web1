from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


class BookingRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    date: str
    time: str
    guests: int
    special_requests: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class BookingResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    email: str
    phone: str
    date: str
    time: str
    guests: int
    special_requests: Optional[str] = None
    confirmation_number: str
    timestamp: datetime


class ContactRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class OrderItem(BaseModel):
    id: str
    name: str
    price: float
    quantity: int
    image: str


class OrderRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    items: List[OrderItem]
    customer_name: str
    customer_email: str
    customer_phone: str
    delivery_address: Optional[str] = None
    total: float
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class OrderResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    order_number: str
    items: List[OrderItem]
    customer_name: str
    total: float
    timestamp: datetime


@api_router.get("/")
async def root():
    return {"message": "Mimosa Restaurant API"}


@api_router.post("/bookings", response_model=BookingResponse)
async def create_booking(booking: BookingRequest):
    confirmation_number = f"MIM-{uuid.uuid4().hex[:8].upper()}"
    
    booking_dict = booking.model_dump()
    booking_dict['timestamp'] = booking_dict['timestamp'].isoformat()
    booking_dict['confirmation_number'] = confirmation_number
    
    await db.bookings.insert_one(booking_dict)
    
    response = BookingResponse(
        id=booking.id,
        name=booking.name,
        email=booking.email,
        phone=booking.phone,
        date=booking.date,
        time=booking.time,
        guests=booking.guests,
        special_requests=booking.special_requests,
        confirmation_number=confirmation_number,
        timestamp=booking.timestamp
    )
    
    return response


@api_router.get("/bookings", response_model=List[BookingResponse])
async def get_bookings():
    bookings = await db.bookings.find({}, {"_id": 0}).to_list(1000)
    
    for booking in bookings:
        if isinstance(booking['timestamp'], str):
            booking['timestamp'] = datetime.fromisoformat(booking['timestamp'])
    
    return bookings


@api_router.post("/contact")
async def create_contact(contact: ContactRequest):
    contact_dict = contact.model_dump()
    contact_dict['timestamp'] = contact_dict['timestamp'].isoformat()
    
    await db.contacts.insert_one(contact_dict)
    
    return {"message": "Thank you for contacting us! We'll get back to you soon.", "id": contact.id}


@api_router.post("/orders", response_model=OrderResponse)
async def create_order(order: OrderRequest):
    order_number = f"ORD-{uuid.uuid4().hex[:8].upper()}"
    
    order_dict = order.model_dump()
    order_dict['timestamp'] = order_dict['timestamp'].isoformat()
    order_dict['order_number'] = order_number
    
    await db.orders.insert_one(order_dict)
    
    response = OrderResponse(
        id=order.id,
        order_number=order_number,
        items=order.items,
        customer_name=order.customer_name,
        total=order.total,
        timestamp=order.timestamp
    )
    
    return response


@api_router.get("/orders", response_model=List[OrderResponse])
async def get_orders():
    orders = await db.orders.find({}, {"_id": 0}).to_list(1000)
    
    for order in orders:
        if isinstance(order['timestamp'], str):
            order['timestamp'] = datetime.fromisoformat(order['timestamp'])
    
    return orders


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

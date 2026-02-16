import requests
import sys
import json
from datetime import datetime, timedelta

class MimosaAPITester:
    def __init__(self, base_url="https://culinary-ux-2.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            else:
                self.log_test(name, False, f"Unsupported method: {method}")
                return False, {}

            success = response.status_code == expected_status
            
            if success:
                try:
                    response_data = response.json()
                    self.log_test(name, True, f"Status: {response.status_code}")
                    return True, response_data
                except:
                    self.log_test(name, True, f"Status: {response.status_code} (No JSON response)")
                    return True, {}
            else:
                try:
                    error_data = response.json()
                    self.log_test(name, False, f"Expected {expected_status}, got {response.status_code}. Response: {error_data}")
                except:
                    self.log_test(name, False, f"Expected {expected_status}, got {response.status_code}. Response: {response.text}")
                return False, {}

        except requests.exceptions.RequestException as e:
            self.log_test(name, False, f"Request failed: {str(e)}")
            return False, {}
        except Exception as e:
            self.log_test(name, False, f"Unexpected error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )
        return success

    def test_create_booking(self):
        """Test booking creation"""
        tomorrow = (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d')
        
        booking_data = {
            "name": "John Doe",
            "email": "john.doe@test.com",
            "phone": "+48 123 456 789",
            "date": tomorrow,
            "time": "19:00",
            "guests": 4,
            "special_requests": "Window table please"
        }
        
        success, response = self.run_test(
            "Create Booking",
            "POST",
            "bookings",
            200,
            data=booking_data
        )
        
        if success and 'confirmation_number' in response:
            print(f"   Confirmation Number: {response['confirmation_number']}")
            return True, response['id']
        return False, None

    def test_get_bookings(self):
        """Test getting all bookings"""
        success, response = self.run_test(
            "Get All Bookings",
            "GET",
            "bookings",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} bookings")
            return True
        return False

    def test_create_contact(self):
        """Test contact form submission"""
        contact_data = {
            "name": "Jane Smith",
            "email": "jane.smith@test.com",
            "subject": "Reservation Inquiry",
            "message": "I would like to make a reservation for a special occasion."
        }
        
        success, response = self.run_test(
            "Create Contact Message",
            "POST",
            "contact",
            200,
            data=contact_data
        )
        
        if success and 'message' in response:
            print(f"   Response: {response['message']}")
            return True
        return False

    def test_create_order(self):
        """Test order creation"""
        order_data = {
            "items": [
                {
                    "id": "1",
                    "name": "Mediterranean Breakfast",
                    "price": 42.0,
                    "quantity": 2,
                    "image": "https://images.unsplash.com/photo-1749819400297-3f34695154a9"
                },
                {
                    "id": "2",
                    "name": "Signature Mimosa",
                    "price": 28.0,
                    "quantity": 1,
                    "image": "https://images.unsplash.com/photo-1767065702666-dfc9f3207f84"
                }
            ],
            "customer_name": "Alice Johnson",
            "customer_email": "alice.johnson@test.com",
            "customer_phone": "+48 987 654 321",
            "delivery_address": "ul. Długa 123, 80-827 Gdańsk",
            "total": 112.0
        }
        
        success, response = self.run_test(
            "Create Order",
            "POST",
            "orders",
            200,
            data=order_data
        )
        
        if success and 'order_number' in response:
            print(f"   Order Number: {response['order_number']}")
            return True, response['id']
        return False, None

    def test_get_orders(self):
        """Test getting all orders"""
        success, response = self.run_test(
            "Get All Orders",
            "GET",
            "orders",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} orders")
            return True
        return False

    def test_invalid_booking(self):
        """Test booking with missing required fields"""
        invalid_booking = {
            "name": "Test User",
            # Missing required fields
        }
        
        success, response = self.run_test(
            "Invalid Booking (Missing Fields)",
            "POST",
            "bookings",
            422,  # Validation error
            data=invalid_booking
        )
        return success

    def test_invalid_order(self):
        """Test order with invalid data"""
        invalid_order = {
            "items": [],  # Empty items
            "customer_name": "",  # Empty name
            "total": -10  # Negative total
        }
        
        success, response = self.run_test(
            "Invalid Order (Empty Items)",
            "POST",
            "orders",
            422,  # Validation error
            data=invalid_order
        )
        return success

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Mimosa Restaurant API Tests")
        print("=" * 50)
        
        # Test basic connectivity
        if not self.test_root_endpoint():
            print("❌ Root endpoint failed - stopping tests")
            return False
        
        # Test booking functionality
        print("\n📅 Testing Booking System...")
        booking_success, booking_id = self.test_create_booking()
        self.test_get_bookings()
        
        # Test contact functionality
        print("\n📧 Testing Contact System...")
        self.test_create_contact()
        
        # Test order functionality
        print("\n🛒 Testing Order System...")
        order_success, order_id = self.test_create_order()
        self.test_get_orders()
        
        # Test error handling
        print("\n🔍 Testing Error Handling...")
        self.test_invalid_booking()
        self.test_invalid_order()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return True
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return False

def main():
    tester = MimosaAPITester()
    success = tester.run_all_tests()
    
    # Save detailed results
    with open('/app/test_reports/backend_api_results.json', 'w') as f:
        json.dump({
            'timestamp': datetime.now().isoformat(),
            'total_tests': tester.tests_run,
            'passed_tests': tester.tests_passed,
            'success_rate': f"{(tester.tests_passed/tester.tests_run)*100:.1f}%",
            'results': tester.test_results
        }, f, indent=2)
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())
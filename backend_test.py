import requests
import sys
from datetime import datetime

class VisitorManagementAPITester:
    def __init__(self, base_url="https://bb8d5564-965c-491f-8e96-d2d6f42e5c7e.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)

            print(f"Response Status: {response.status_code}")
            print(f"Response Body: {response.text}")

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")

            return success, response.json() if response.text and response.status_code < 500 else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_health_check(self):
        """Test the health check endpoint"""
        return self.run_test("Health Check", "GET", "api/", 200)

    def test_add_visitor(self):
        """Test adding a visitor (expected by frontend)"""
        visitor_data = {
            "visitorName": "John Doe",
            "purpose": "Business Meeting",
            "whomToMeet": "Jane Smith",
            "date": "2025-01-15",
            "checkOutTime": "17:00"
        }
        return self.run_test("Add Visitor", "POST", "api/addVisitor", 200, visitor_data)

    def test_get_visitors(self):
        """Test getting all visitors (expected by frontend)"""
        return self.run_test("Get Visitors", "GET", "api/visitors", 200)

    def test_existing_status_endpoints(self):
        """Test the existing status endpoints"""
        # Test POST /api/status
        status_data = {"client_name": "Test Client"}
        success1, _ = self.run_test("Create Status Check", "POST", "api/status", 200, status_data)
        
        # Test GET /api/status
        success2, _ = self.run_test("Get Status Checks", "GET", "api/status", 200)
        
        return success1 and success2

def main():
    print("🚀 Starting Visitor Management System API Tests")
    print("=" * 60)
    
    tester = VisitorManagementAPITester()

    # Test 1: Health check
    print("\n📋 TESTING BASIC CONNECTIVITY")
    tester.test_health_check()

    # Test 2: Test visitor management endpoints (what frontend expects)
    print("\n📋 TESTING VISITOR MANAGEMENT ENDPOINTS (FRONTEND REQUIREMENTS)")
    tester.test_add_visitor()
    tester.test_get_visitors()

    # Test 3: Test existing backend endpoints
    print("\n📋 TESTING EXISTING BACKEND ENDPOINTS")
    tester.test_existing_status_endpoints()

    # Print results
    print("\n" + "=" * 60)
    print(f"📊 FINAL RESULTS: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed < tester.tests_run:
        print("\n❌ CRITICAL ISSUES FOUND:")
        print("- Frontend expects /api/addVisitor and /api/visitors endpoints")
        print("- Backend only provides /api/status endpoints")
        print("- Complete API mismatch between frontend and backend")
        return 1
    else:
        print("\n✅ All tests passed!")
        return 0

if __name__ == "__main__":
    sys.exit(main())
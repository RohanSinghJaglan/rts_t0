#!/bin/bash

# API Testing Script for Livestream Overlay Manager
# This script tests all API endpoints

BASE_URL="http://localhost:5000/api"
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "🧪 Testing Livestream Overlay Manager API"
echo "=========================================="
echo ""

# Test 1: Health Check
echo "Test 1: Health Check"
response=$(curl -s -w "\n%{http_code}" ${BASE_URL}/health)
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "200" ]; then
    echo -e "${GREEN}✓ PASSED${NC} - Health check successful"
    echo "Response: $body"
else
    echo -e "${RED}✗ FAILED${NC} - Health check failed (HTTP $http_code)"
fi
echo ""

# Test 2: Get All Overlays (Empty)
echo "Test 2: Get All Overlays (should be empty initially)"
response=$(curl -s -w "\n%{http_code}" ${BASE_URL}/overlays)
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "200" ]; then
    echo -e "${GREEN}✓ PASSED${NC} - Retrieved overlays"
    echo "Response: $body"
else
    echo -e "${RED}✗ FAILED${NC} - Failed to get overlays (HTTP $http_code)"
fi
echo ""

# Test 3: Create Text Overlay
echo "Test 3: Create Text Overlay"
response=$(curl -s -w "\n%{http_code}" -X POST ${BASE_URL}/overlays \
  -H "Content-Type: application/json" \
  -d '{
    "type": "text",
    "content": "LIVE NOW!",
    "position": {"x": 10, "y": 10},
    "size": {"width": 200, "height": 50},
    "style": {"fontSize": "20px", "color": "#ff0000"}
  }')
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "201" ]; then
    echo -e "${GREEN}✓ PASSED${NC} - Created text overlay"
    echo "Response: $body"
    # Extract overlay ID for later tests
    OVERLAY_ID=$(echo "$body" | grep -o '"_id":"[^"]*"' | cut -d'"' -f4)
    echo "Overlay ID: $OVERLAY_ID"
else
    echo -e "${RED}✗ FAILED${NC} - Failed to create overlay (HTTP $http_code)"
    echo "Response: $body"
fi
echo ""

# Test 4: Create Logo Overlay
echo "Test 4: Create Logo Overlay"
response=$(curl -s -w "\n%{http_code}" -X POST ${BASE_URL}/overlays \
  -H "Content-Type: application/json" \
  -d '{
    "type": "logo",
    "content": "https://via.placeholder.com/150",
    "position": {"x": 80, "y": 5},
    "size": {"width": 100, "height": 100}
  }')
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "201" ]; then
    echo -e "${GREEN}✓ PASSED${NC} - Created logo overlay"
    echo "Response: $body"
else
    echo -e "${RED}✗ FAILED${NC} - Failed to create logo overlay (HTTP $http_code)"
    echo "Response: $body"
fi
echo ""

# Test 5: Get All Overlays (Should have 2)
echo "Test 5: Get All Overlays (should have 2 now)"
response=$(curl -s -w "\n%{http_code}" ${BASE_URL}/overlays)
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "200" ]; then
    count=$(echo "$body" | grep -o '"_id"' | wc -l)
    echo -e "${GREEN}✓ PASSED${NC} - Retrieved $count overlays"
    echo "Response: $body"
else
    echo -e "${RED}✗ FAILED${NC} - Failed to get overlays (HTTP $http_code)"
fi
echo ""

# Test 6: Get Single Overlay
if [ ! -z "$OVERLAY_ID" ]; then
    echo "Test 6: Get Single Overlay"
    response=$(curl -s -w "\n%{http_code}" ${BASE_URL}/overlays/${OVERLAY_ID})
    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | head -n-1)

    if [ "$http_code" = "200" ]; then
        echo -e "${GREEN}✓ PASSED${NC} - Retrieved single overlay"
        echo "Response: $body"
    else
        echo -e "${RED}✗ FAILED${NC} - Failed to get overlay (HTTP $http_code)"
    fi
    echo ""
fi

# Test 7: Update Overlay
if [ ! -z "$OVERLAY_ID" ]; then
    echo "Test 7: Update Overlay"
    response=$(curl -s -w "\n%{http_code}" -X PUT ${BASE_URL}/overlays/${OVERLAY_ID} \
      -H "Content-Type: application/json" \
      -d '{
        "content": "UPDATED TEXT!",
        "position": {"x": 20, "y": 20}
      }')
    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | head -n-1)

    if [ "$http_code" = "200" ]; then
        echo -e "${GREEN}✓ PASSED${NC} - Updated overlay"
        echo "Response: $body"
    else
        echo -e "${RED}✗ FAILED${NC} - Failed to update overlay (HTTP $http_code)"
    fi
    echo ""
fi

# Test 8: Test Input Validation (Missing Fields)
echo "Test 8: Test Input Validation (should fail with 400)"
response=$(curl -s -w "\n%{http_code}" -X POST ${BASE_URL}/overlays \
  -H "Content-Type: application/json" \
  -d '{"type": "text"}')
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "400" ]; then
    echo -e "${GREEN}✓ PASSED${NC} - Validation working correctly"
    echo "Response: $body"
else
    echo -e "${RED}✗ FAILED${NC} - Validation not working (HTTP $http_code)"
fi
echo ""

# Test 9: Test Invalid Overlay ID
echo "Test 9: Test Invalid Overlay ID (should fail with 400)"
response=$(curl -s -w "\n%{http_code}" ${BASE_URL}/overlays/invalid-id-123)
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "400" ]; then
    echo -e "${GREEN}✓ PASSED${NC} - Invalid ID handling working"
    echo "Response: $body"
else
    echo -e "${RED}✗ FAILED${NC} - Invalid ID not handled properly (HTTP $http_code)"
fi
echo ""

# Test 10: Stream Status
echo "Test 10: Get Stream Status"
response=$(curl -s -w "\n%{http_code}" ${BASE_URL}/stream/status)
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "200" ]; then
    echo -e "${GREEN}✓ PASSED${NC} - Stream status retrieved"
    echo "Response: $body"
else
    echo -e "${RED}✗ FAILED${NC} - Failed to get stream status (HTTP $http_code)"
fi
echo ""

# Test 11: Delete Overlay
if [ ! -z "$OVERLAY_ID" ]; then
    echo "Test 11: Delete Overlay"
    response=$(curl -s -w "\n%{http_code}" -X DELETE ${BASE_URL}/overlays/${OVERLAY_ID})
    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | head -n-1)

    if [ "$http_code" = "200" ]; then
        echo -e "${GREEN}✓ PASSED${NC} - Deleted overlay"
        echo "Response: $body"
    else
        echo -e "${RED}✗ FAILED${NC} - Failed to delete overlay (HTTP $http_code)"
    fi
    echo ""
fi

echo "=========================================="
echo "🏁 API Testing Complete!"
echo ""
echo -e "${YELLOW}Note:${NC} Make sure the backend is running on http://localhost:5000"
echo -e "${YELLOW}Note:${NC} MongoDB should be running and accessible"

const env = require("../config/env");

function jsonResponse(description, schemaName, example) {
  return {
    description,
    content: {
      "application/json": {
        schema: {
          $ref: `#/components/schemas/${schemaName}`
        },
        example
      }
    }
  };
}

function errorExample(statusCode, message, details) {
  return {
    success: false,
    status_code: statusCode,
    message,
    ...(details ? { details } : {})
  };
}

const validationDetails = [
  {
    field: "ip_address",
    message:
      '"ip_address" must be a valid ip address of one of the following versions [ipv4, ipv6] with a optional CIDR'
  }
];

const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "SIEM Backend API",
    version: "1.0.0",
    description:
      "Express API for filtering security alerts, aggregating targeted assets, monitoring highlighted IP addresses, and checking service health."
  },
  servers: [
    {
      url: `http://localhost:${env.port}`,
      description: "Local development server"
    }
  ],
  tags: [
    {
      name: "Health",
      description: "Service health checks"
    },
    {
      name: "Alerts",
      description: "Security alert filtering and dashboard aggregation"
    },
    {
      name: "Highlighted IPs",
      description: "Suspicious IP CRUD and activity monitoring"
    }
  ],
  paths: {
    "/": {
      get: {
        tags: ["Health"],
        summary: "Root API status",
        responses: {
          200: jsonResponse("API is running", "RootResponse", {
            success: true,
            status_code: 200,
            message: "SIEM backend API is running"
          })
        }
      }
    },
    "/api/health": {
      get: {
        tags: ["Health"],
        summary: "Check PostgreSQL and Elasticsearch connectivity",
        responses: {
          200: jsonResponse("All services are up", "HealthResponse", {
            success: true,
            status_code: 200,
            message: "Get health status",
            data: {
              status: "healthy",
              services: {
                postgres: "up",
                elasticsearch: "up"
              }
            }
          }),
          503: jsonResponse(
            "PostgreSQL or Elasticsearch is unavailable",
            "HealthUnavailableResponse",
            errorExample(503, "Health check failed", {
              status: "unhealthy",
              services: {
                postgres: "up",
                elasticsearch: "down"
              }
            })
          ),
          500: jsonResponse(
            "Unexpected health controller failure",
            "ErrorResponse",
            errorExample(500, "Failed to get health status")
          )
        }
      }
    },
    "/api/alerts": {
      get: {
        tags: ["Alerts"],
        summary: "Filter security alert logs by asset metadata",
        description:
          "Filters PostgreSQL assets by department and risk, then fetches matching Elasticsearch alerts using network_target_ip.",
        parameters: [
          {
            name: "department",
            in: "query",
            required: true,
            schema: {
              type: "string",
              maxLength: 100,
              example: "Finance"
            }
          },
          {
            name: "risk",
            in: "query",
            required: true,
            schema: {
              type: "string",
              maxLength: 50,
              example: "High"
            }
          },
          {
            name: "page",
            in: "query",
            required: true,
            schema: {
              type: "integer",
              minimum: 1,
              example: 1
            }
          },
          {
            name: "limit",
            in: "query",
            required: true,
            schema: {
              type: "integer",
              minimum: 1,
              maximum: env.maxPageLimit,
              example: env.defaultPageLimit
            }
          }
        ],
        responses: {
          200: jsonResponse(
            "Alert logs fetched successfully",
            "AlertListResponse",
            {
              success: true,
              status_code: 200,
              message: "Get alert logs",
              meta: {
                total_data: 10,
                page: 1,
                limit: 20
              },
              data: [
                {
                  timestamp: "2026-06-01T10:01:00Z",
                  source_ip: "185.220.101.5",
                  target_ip: "192.168.20.50",
                  alert_name:
                    "BROWSER-CHROME CVE-2023-3079 Exploit Attempt",
                  severity: 1
                }
              ]
            }
          ),
          400: jsonResponse(
            "Query validation failed",
            "ValidationErrorResponse",
            errorExample(400, "Get alert logs", [
              {
                field: "page",
                message: '"page" is required'
              }
            ])
          ),
          404: jsonResponse(
            "No alert logs matched the filters",
            "ErrorResponse",
            errorExample(404, "Alert logs not found")
          ),
          500: jsonResponse(
            "PostgreSQL or Elasticsearch data retrieval failed",
            "ErrorResponse",
            errorExample(500, "Failed to get alert logs")
          )
        }
      }
    },
    "/api/dashboard/top-targeted-assets": {
      get: {
        tags: ["Alerts"],
        summary: "Get top 5 most frequently targeted internal assets",
        responses: {
          200: jsonResponse(
            "Top targeted assets fetched successfully",
            "TopTargetedAssetsResponse",
            {
              success: true,
              status_code: 200,
              message: "Get top targeted assets",
              meta: {
                total_data: 1
              },
              data: [
                {
                  target_ip: "192.168.20.50",
                  total_attacks: 9,
                  asset_name: "Web App Client Portal",
                  department: "IT Operation"
                }
              ]
            }
          ),
          404: jsonResponse(
            "No targeted asset data was found",
            "ErrorResponse",
            errorExample(404, "Top targeted assets not found")
          ),
          500: jsonResponse(
            "PostgreSQL or Elasticsearch data retrieval failed",
            "ErrorResponse",
            errorExample(500, "Failed to get top targeted assets")
          )
        }
      }
    },
    "/api/highlighted-ips": {
      post: {
        tags: ["Highlighted IPs"],
        summary: "Add highlighted IP",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateHighlightedIpRequest"
              },
              example: {
                ip_address: "185.220.101.5",
                label: "Suspicious scanner",
                notes: "Observed repeatedly in alert logs"
              }
            }
          }
        },
        responses: {
          201: jsonResponse(
            "Highlighted IP created successfully",
            "HighlightedIpItemResponse",
            {
              success: true,
              status_code: 201,
              message: "Create highlighted IP",
              data: {
                id: 1,
                ip_address: "185.220.101.5",
                label: "Suspicious scanner",
                notes: "Observed repeatedly in alert logs",
                created_at: "2026-06-26T11:01:07.326Z",
                updated_at: "2026-06-26T11:01:07.326Z"
              }
            }
          ),
          400: jsonResponse(
            "Request body validation failed",
            "ValidationErrorResponse",
            errorExample(400, "Create highlighted IP", validationDetails)
          ),
          409: jsonResponse(
            "The IP address is already highlighted",
            "ErrorResponse",
            errorExample(409, "Data already exists")
          ),
          500: jsonResponse(
            "Highlighted IP creation failed",
            "ErrorResponse",
            errorExample(500, "Failed to create highlighted IP")
          )
        }
      },
      get: {
        tags: ["Highlighted IPs"],
        summary: "List highlighted IPs",
        description: "Returns an empty data array when no highlighted IP exists.",
        responses: {
          200: jsonResponse(
            "Highlighted IP list fetched successfully",
            "HighlightedIpListResponse",
            {
              success: true,
              status_code: 200,
              message: "Get highlighted IP list",
              meta: {
                total_data: 1
              },
              data: [
                {
                  id: 1,
                  ip_address: "185.220.101.5",
                  label: "Suspicious scanner",
                  notes: "Observed repeatedly in alert logs",
                  created_at: "2026-06-26T11:01:07.326Z",
                  updated_at: "2026-06-26T11:01:07.326Z"
                }
              ]
            }
          ),
          500: jsonResponse(
            "Highlighted IP list retrieval failed",
            "ErrorResponse",
            errorExample(500, "Failed to get highlighted IP list")
          )
        }
      }
    },
    "/api/highlighted-ips/{id}": {
      patch: {
        tags: ["Highlighted IPs"],
        summary: "Update highlighted IP",
        description:
          "At least one of ip_address, label, or notes must be provided. A missing record is currently returned as an update failure.",
        parameters: [
          {
            $ref: "#/components/parameters/HighlightedIpId"
          }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/UpdateHighlightedIpRequest"
              },
              examples: {
                updateLabel: {
                  value: {
                    label: "Confirmed suspicious IP",
                    notes: "Updated after analyst review"
                  }
                },
                updateAllFields: {
                  value: {
                    ip_address: "45.95.168.2",
                    label: "Known scanner",
                    notes: "High frequency source IP"
                  }
                }
              }
            }
          }
        },
        responses: {
          200: jsonResponse(
            "Highlighted IP updated successfully",
            "HighlightedIpItemResponse",
            {
              success: true,
              status_code: 200,
              message: "Update highlighted IP",
              data: {
                id: 1,
                ip_address: "45.95.168.2",
                label: "Known scanner",
                notes: "High frequency source IP",
                created_at: "2026-06-26T11:01:07.326Z",
                updated_at: "2026-06-27T08:30:00.000Z"
              }
            }
          ),
          400: jsonResponse(
            "Path parameter or request body validation failed",
            "ValidationErrorResponse",
            errorExample(400, "Update highlighted IP", [
              {
                field: "id",
                message: '"id" must be greater than or equal to 1'
              }
            ])
          ),
          404: jsonResponse(
            "The new IP address by ID is not found",
            "ErrorResponse",
            errorExample(404, "ID from Highlighted IP is not found")
          ),
          409: jsonResponse(
            "The new IP address is already highlighted",
            "ErrorResponse",
            errorExample(409, "Data already exists")
          ),
          500: jsonResponse(
            "Highlighted IP update failed or the record does not exist",
            "ErrorResponse",
            errorExample(500, "Failed to update highlighted IP")
          )
        }
      },
      delete: {
        tags: ["Highlighted IPs"],
        summary: "Delete highlighted IP",
        description:
          "A missing record is currently returned as a deletion failure.",
        parameters: [
          {
            $ref: "#/components/parameters/HighlightedIpId"
          }
        ],
        responses: {
          200: jsonResponse(
            "Highlighted IP deleted successfully",
            "DeleteHighlightedIpResponse",
            {
              success: true,
              status_code: 200,
              message: "Delete highlighted IP"
            }
          ),
          400: jsonResponse(
            "Path parameter validation failed",
            "ValidationErrorResponse",
            errorExample(400, "Delete highlighted IP", [
              {
                field: "id",
                message: '"id" must be a number'
              }
            ])
          ),
          404: jsonResponse(
            "The Highlighted IP by ID is not found",
            "ErrorResponse",
            errorExample(404, "ID from Highlighted IP is not found")
          ),
          500: jsonResponse(
            "Highlighted IP deletion failed or the record does not exist",
            "ErrorResponse",
            errorExample(500, "Failed to delete highlighted IP")
          )
        }
      }
    },
    "/api/highlighted-ips/activity": {
      get: {
        tags: ["Highlighted IPs"],
        summary: "Get alert activity from highlighted source IPs",
        responses: {
          200: jsonResponse(
            "Highlighted IP activity fetched successfully",
            "AlertActivityResponse",
            {
              success: true,
              status_code: 200,
              message: "Get highlighted IP activity",
              meta: {
                total_data: 4
              },
              data: [
                {
                  timestamp: "2026-06-01T10:01:00Z",
                  source_ip: "185.220.101.5",
                  target_ip: "192.168.20.50",
                  alert_name:
                    "BROWSER-CHROME CVE-2023-3079 Exploit Attempt",
                  severity: 1
                }
              ]
            }
          ),
          404: jsonResponse(
            "No alert activity exists for highlighted IPs",
            "ErrorResponse",
            errorExample(404, "Highlighted IP activity not found")
          ),
          500: jsonResponse(
            "Highlighted IP or alert activity retrieval failed",
            "ErrorResponse",
            errorExample(500, "Failed to get highlighted IP activity")
          )
        }
      }
    }
  },
  components: {
    parameters: {
      HighlightedIpId: {
        name: "id",
        in: "path",
        required: true,
        schema: {
          type: "integer",
          minimum: 1,
          example: 1
        }
      }
    },
    schemas: {
      RootResponse: {
        type: "object",
        required: ["success", "status_code", "message"],
        properties: {
          success: {
            type: "boolean",
            enum: [true]
          },
          status_code: {
            type: "integer",
            enum: [200]
          },
          message: {
            type: "string"
          }
        }
      },
      ServiceStatus: {
        type: "object",
        required: ["postgres", "elasticsearch"],
        properties: {
          postgres: {
            type: "string",
            enum: ["up", "down"]
          },
          elasticsearch: {
            type: "string",
            enum: ["up", "down"]
          }
        }
      },
      HealthData: {
        type: "object",
        required: ["status", "services"],
        properties: {
          status: {
            type: "string",
            enum: ["healthy"]
          },
          services: {
            $ref: "#/components/schemas/ServiceStatus"
          }
        }
      },
      HealthResponse: {
        type: "object",
        required: ["success", "status_code", "message", "data"],
        properties: {
          success: {
            type: "boolean",
            enum: [true]
          },
          status_code: {
            type: "integer",
            enum: [200]
          },
          message: {
            type: "string"
          },
          data: {
            $ref: "#/components/schemas/HealthData"
          }
        }
      },
      HealthUnavailableResponse: {
        type: "object",
        required: ["success", "status_code", "message", "details"],
        properties: {
          success: {
            type: "boolean",
            enum: [false]
          },
          status_code: {
            type: "integer",
            enum: [503]
          },
          message: {
            type: "string"
          },
          details: {
            type: "object",
            required: ["status", "services"],
            properties: {
              status: {
                type: "string",
                enum: ["unhealthy"]
              },
              services: {
                $ref: "#/components/schemas/ServiceStatus"
              }
            }
          }
        }
      },
      Alert: {
        type: "object",
        required: [
          "timestamp",
          "source_ip",
          "target_ip",
          "alert_name",
          "severity"
        ],
        properties: {
          timestamp: {
            type: "string",
            format: "date-time"
          },
          source_ip: {
            type: "string"
          },
          target_ip: {
            type: "string"
          },
          alert_name: {
            type: "string"
          },
          severity: {
            type: "integer"
          }
        }
      },
      AlertListResponse: {
        type: "object",
        required: ["success", "status_code", "message", "meta", "data"],
        properties: {
          success: {
            type: "boolean",
            enum: [true]
          },
          status_code: {
            type: "integer",
            enum: [200]
          },
          message: {
            type: "string"
          },
          meta: {
            type: "object",
            required: ["total_data", "page", "limit"],
            properties: {
              total_data: {
                type: "integer",
                minimum: 0
              },
              page: {
                type: "integer",
                minimum: 1
              },
              limit: {
                type: "integer",
                minimum: 1,
                maximum: env.maxPageLimit
              }
            }
          },
          data: {
            type: "array",
            items: {
              $ref: "#/components/schemas/Alert"
            }
          }
        }
      },
      AlertActivityResponse: {
        type: "object",
        required: ["success", "status_code", "message", "meta", "data"],
        properties: {
          success: {
            type: "boolean",
            enum: [true]
          },
          status_code: {
            type: "integer",
            enum: [200]
          },
          message: {
            type: "string"
          },
          meta: {
            type: "object",
            required: ["total_data"],
            properties: {
              total_data: {
                type: "integer",
                minimum: 0
              }
            }
          },
          data: {
            type: "array",
            items: {
              $ref: "#/components/schemas/Alert"
            }
          }
        }
      },
      TopTargetedAsset: {
        type: "object",
        required: [
          "target_ip",
          "total_attacks",
          "asset_name",
          "department"
        ],
        properties: {
          target_ip: {
            type: "string"
          },
          total_attacks: {
            type: "integer",
            minimum: 0
          },
          asset_name: {
            type: "string",
            nullable: true
          },
          department: {
            type: "string",
            nullable: true
          }
        }
      },
      TopTargetedAssetsResponse: {
        type: "object",
        required: ["success", "status_code", "message", "meta", "data"],
        properties: {
          success: {
            type: "boolean",
            enum: [true]
          },
          status_code: {
            type: "integer",
            enum: [200]
          },
          message: {
            type: "string"
          },
          meta: {
            type: "object",
            required: ["total_data"],
            properties: {
              total_data: {
                type: "integer",
                minimum: 0,
                maximum: 5
              }
            }
          },
          data: {
            type: "array",
            maxItems: 5,
            items: {
              $ref: "#/components/schemas/TopTargetedAsset"
            }
          }
        }
      },
      HighlightedIp: {
        type: "object",
        required: [
          "id",
          "ip_address",
          "label",
          "notes",
          "created_at",
          "updated_at"
        ],
        properties: {
          id: {
            type: "integer",
            minimum: 1
          },
          ip_address: {
            type: "string"
          },
          label: {
            type: "string",
            nullable: true
          },
          notes: {
            type: "string",
            nullable: true
          },
          created_at: {
            type: "string",
            format: "date-time"
          },
          updated_at: {
            type: "string",
            format: "date-time"
          }
        }
      },
      CreateHighlightedIpRequest: {
        type: "object",
        required: ["ip_address"],
        properties: {
          ip_address: {
            type: "string",
            description: "IPv4 or IPv6 address with an optional CIDR suffix",
            example: "185.220.101.5"
          },
          label: {
            type: "string",
            nullable: true,
            maxLength: 100
          },
          notes: {
            type: "string",
            nullable: true,
            maxLength: 500
          }
        }
      },
      UpdateHighlightedIpRequest: {
        type: "object",
        minProperties: 1,
        properties: {
          ip_address: {
            type: "string",
            description: "IPv4 or IPv6 address with an optional CIDR suffix",
            example: "45.95.168.2"
          },
          label: {
            type: "string",
            nullable: true,
            maxLength: 100
          },
          notes: {
            type: "string",
            nullable: true,
            maxLength: 500
          }
        }
      },
      HighlightedIpItemResponse: {
        type: "object",
        required: ["success", "status_code", "message", "data"],
        properties: {
          success: {
            type: "boolean",
            enum: [true]
          },
          status_code: {
            type: "integer",
            enum: [200, 201]
          },
          message: {
            type: "string"
          },
          data: {
            $ref: "#/components/schemas/HighlightedIp"
          }
        }
      },
      HighlightedIpListResponse: {
        type: "object",
        required: ["success", "status_code", "message", "meta", "data"],
        properties: {
          success: {
            type: "boolean",
            enum: [true]
          },
          status_code: {
            type: "integer",
            enum: [200]
          },
          message: {
            type: "string"
          },
          meta: {
            type: "object",
            required: ["total_data"],
            properties: {
              total_data: {
                type: "integer",
                minimum: 0
              }
            }
          },
          data: {
            type: "array",
            items: {
              $ref: "#/components/schemas/HighlightedIp"
            }
          }
        }
      },
      DeleteHighlightedIpResponse: {
        type: "object",
        required: ["success", "status_code", "message"],
        properties: {
          success: {
            type: "boolean",
            enum: [true]
          },
          status_code: {
            type: "integer",
            enum: [200]
          },
          message: {
            type: "string"
          }
        }
      },
      ValidationDetail: {
        type: "object",
        required: ["field", "message"],
        properties: {
          field: {
            type: "string"
          },
          message: {
            type: "string"
          }
        }
      },
      ValidationErrorResponse: {
        type: "object",
        required: ["success", "status_code", "message", "details"],
        properties: {
          success: {
            type: "boolean",
            enum: [false]
          },
          status_code: {
            type: "integer",
            enum: [400]
          },
          message: {
            type: "string"
          },
          details: {
            type: "array",
            items: {
              $ref: "#/components/schemas/ValidationDetail"
            }
          }
        }
      },
      ErrorResponse: {
        type: "object",
        required: ["success", "status_code", "message"],
        properties: {
          success: {
            type: "boolean",
            enum: [false]
          },
          status_code: {
            type: "integer",
            enum: [404, 409, 500]
          },
          message: {
            type: "string"
          }
        }
      }
    }
  }
};

module.exports = openApiSpec;

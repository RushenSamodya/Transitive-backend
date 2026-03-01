const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'TransitLive API',
      version: '1.0.0',
      description: 'Fleet Management System API for Sri Lanka Transport Board (SLTB)',
    },
    servers: [{ url: '/api', description: 'API Server' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token from /api/auth/login',
        },
      },
      schemas: {
        // ── Auth ─────────────────────────────────────────────────────────────
        RegisterInput: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Rushen Admin' },
            email: { type: 'string', format: 'email', example: 'rushen@transitlive.com' },
            password: { type: 'string', minLength: 6, example: 'secret123' },
            role: { type: 'string', enum: ['admin', 'depot_manager'], default: 'depot_manager' },
            depotId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d1' },
          },
        },
        LoginInput: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'rushen@transitlive.com' },
            password: { type: 'string', example: 'secret123' },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string', enum: ['admin', 'depot_manager'] },
            depotId: { type: 'string', nullable: true },
            token: { type: 'string' },
          },
        },

        // ── Depot ─────────────────────────────────────────────────────────────
        DepotInput: {
          type: 'object',
          required: ['name', 'location', 'city', 'contactNumber'],
          properties: {
            name: { type: 'string', example: 'Colombo Central Depot' },
            location: { type: 'string', example: 'Maradana' },
            city: { type: 'string', example: 'Colombo' },
            contactNumber: { type: 'string', example: '0112345678' },
            managerId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d1' },
          },
        },
        Depot: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            location: { type: 'string' },
            city: { type: 'string' },
            contactNumber: { type: 'string' },
            managerId: { $ref: '#/components/schemas/UserRef' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },

        // ── Bus ───────────────────────────────────────────────────────────────
        BusInput: {
          type: 'object',
          required: ['model', 'number'],
          properties: {
            depotId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d1' },
            model: { type: 'string', example: 'Ashok Leyland Viking' },
            number: { type: 'string', example: 'NB-1234' },
            mileage: { type: 'number', example: 120000 },
            dailyFuelConsumption: { type: 'number', example: 45 },
            dailyRevenue: { type: 'number', example: 12000 },
            maintenanceCost: { type: 'number', example: 3000 },
            status: {
              type: 'string',
              enum: ['active', 'inactive', 'maintenance', 'breakdown'],
              default: 'active',
            },
          },
        },
        Bus: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            depotId: { type: 'string' },
            model: { type: 'string' },
            number: { type: 'string' },
            mileage: { type: 'number' },
            dailyFuelConsumption: { type: 'number' },
            dailyRevenue: { type: 'number' },
            maintenanceCost: { type: 'number' },
            status: { type: 'string', enum: ['active', 'inactive', 'maintenance', 'breakdown'] },
            lastServiceDate: { type: 'string', format: 'date-time', nullable: true },
            nextServiceDue: { type: 'string', format: 'date-time', nullable: true },
          },
        },

        // ── Driver ────────────────────────────────────────────────────────────
        DriverInput: {
          type: 'object',
          required: ['name', 'contactNumber', 'licenseNumber', 'licenseExpiry'],
          properties: {
            depotId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d1' },
            name: { type: 'string', example: 'Kamal Perera' },
            contactNumber: { type: 'string', example: '0771234567' },
            licenseNumber: { type: 'string', example: 'LIC-00123' },
            licenseExpiry: { type: 'string', format: 'date', example: '2027-06-30' },
            availability: {
              type: 'string',
              enum: ['available', 'on_duty', 'off', 'leave'],
              default: 'available',
            },
          },
        },

        // ── Conductor ─────────────────────────────────────────────────────────
        ConductorInput: {
          type: 'object',
          required: ['name', 'contactNumber'],
          properties: {
            depotId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d1' },
            name: { type: 'string', example: 'Nimal Silva' },
            contactNumber: { type: 'string', example: '0779876543' },
            availability: {
              type: 'string',
              enum: ['available', 'on_duty', 'off', 'leave'],
              default: 'available',
            },
          },
        },

        // ── Route ─────────────────────────────────────────────────────────────
        RouteInput: {
          type: 'object',
          required: ['routeName', 'startLocation', 'endLocation', 'distanceKm', 'estimatedDuration'],
          properties: {
            routeName: { type: 'string', example: 'Colombo - Kandy' },
            startLocation: { type: 'string', example: 'Colombo Fort' },
            endLocation: { type: 'string', example: 'Kandy Bus Stand' },
            distanceKm: { type: 'number', example: 115.5 },
            estimatedDuration: { type: 'integer', example: 180, description: 'In minutes' },
          },
        },

        // ── Schedule ──────────────────────────────────────────────────────────
        ScheduleInput: {
          type: 'object',
          required: ['routeId', 'busId', 'driverId', 'conductorId', 'date', 'departureTime', 'arrivalTime'],
          properties: {
            depotId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d1' },
            routeId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d2' },
            busId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d3' },
            driverId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d4' },
            conductorId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d5' },
            date: { type: 'string', format: 'date', example: '2026-03-01' },
            departureTime: { type: 'string', example: '06:00', description: 'HH:MM 24-hour format' },
            arrivalTime: { type: 'string', example: '09:00', description: 'HH:MM 24-hour format' },
            tripsTotal: { type: 'integer', default: 1, example: 2 },
          },
        },
        Schedule: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            depotId: { type: 'string' },
            routeId: { type: 'object', description: 'Populated route' },
            busId: { type: 'object', description: 'Populated bus' },
            driverId: { type: 'object', description: 'Populated driver' },
            conductorId: { type: 'object', description: 'Populated conductor' },
            date: { type: 'string', format: 'date-time' },
            departureTime: { type: 'string', example: '06:00' },
            arrivalTime: { type: 'string', example: '09:00' },
            bufferStart: { type: 'string', example: '05:00', description: 'Auto-computed: departure - 1hr' },
            bufferEnd: { type: 'string', example: '10:00', description: 'Auto-computed: arrival + 1hr' },
            status: { type: 'string', enum: ['scheduled', 'in_progress', 'completed', 'cancelled'] },
            tripsTotal: { type: 'integer' },
            tripsDone: { type: 'integer' },
            tripsRemaining: { type: 'integer' },
            flaggedForReassignment: { type: 'boolean' },
            flagReason: { type: 'string', nullable: true },
          },
        },

        // ── Maintenance ───────────────────────────────────────────────────────
        MaintenanceInput: {
          type: 'object',
          required: ['busId', 'type', 'scheduledDate'],
          properties: {
            depotId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d1' },
            busId: { type: 'string', example: '65f1a2b3c4d5e6f7a8b9c0d3' },
            type: { type: 'string', enum: ['routine', 'repair', 'breakdown'] },
            scheduledDate: { type: 'string', format: 'date', example: '2026-03-05' },
            description: { type: 'string', example: 'Monthly service check' },
            cost: { type: 'number', example: 5000 },
          },
        },

        // ── Shared ────────────────────────────────────────────────────────────
        UserRef: {
          type: 'object',
          properties: { _id: { type: 'string' }, name: { type: 'string' }, email: { type: 'string' } },
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: { type: 'object' },
          },
        },
        ListResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            count: { type: 'integer' },
            data: { type: 'array', items: { type: 'object' } },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Error description' },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
    paths: {
      // ── AUTH ─────────────────────────────────────────────────────────────────
      '/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Register a new user',
          security: [],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterInput' } } } },
          responses: {
            201: { description: 'User registered', content: { 'application/json': { schema: { allOf: [{ $ref: '#/components/schemas/SuccessResponse' }, { properties: { data: { $ref: '#/components/schemas/AuthResponse' } } }] } } } },
            409: { description: 'Email already registered', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
            422: { description: 'Validation error' },
          },
        },
      },
      '/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Login and get JWT token',
          security: [],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginInput' } } } },
          responses: {
            200: { description: 'Login successful', content: { 'application/json': { schema: { allOf: [{ $ref: '#/components/schemas/SuccessResponse' }, { properties: { data: { $ref: '#/components/schemas/AuthResponse' } } }] } } } },
            401: { description: 'Invalid credentials' },
          },
        },
      },
      '/auth/me': {
        get: {
          tags: ['Auth'],
          summary: 'Get current logged-in user',
          responses: {
            200: { description: 'Current user', content: { 'application/json': { schema: { $ref: '#/components/schemas/SuccessResponse' } } } },
            401: { description: 'Not authorized' },
          },
        },
      },

      // ── USERS ─────────────────────────────────────────────────────────────────
      '/users': {
        get: {
          tags: ['Users'],
          summary: 'Get all users (admin only)',
          responses: { 200: { description: 'List of users', content: { 'application/json': { schema: { $ref: '#/components/schemas/ListResponse' } } } }, 403: { description: 'Admins only' } },
        },
      },
      '/users/{id}': {
        get: {
          tags: ['Users'],
          summary: 'Get a user by ID (admin only)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'User found' }, 404: { description: 'User not found' } },
        },
        put: {
          tags: ['Users'],
          summary: 'Update a user (admin only). Assigning depotId auto-updates depot.managerId',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            content: {
              'application/json': {
                schema: {
                  properties: {
                    name: { type: 'string' },
                    email: { type: 'string' },
                    role: { type: 'string', enum: ['admin', 'depot_manager'] },
                    depotId: { type: 'string', description: 'Auto-syncs depot.managerId' },
                  },
                },
              },
            },
          },
          responses: { 200: { description: 'User updated' }, 404: { description: 'User not found' } },
        },
        delete: {
          tags: ['Users'],
          summary: 'Delete a user (admin only)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'User deleted' }, 404: { description: 'User not found' } },
        },
      },

      // ── DEPOTS ─────────────────────────────────────────────────────────────────
      '/depots': {
        get: {
          tags: ['Depots'],
          summary: 'Get all depots (both roles)',
          responses: { 200: { description: 'List of depots', content: { 'application/json': { schema: { $ref: '#/components/schemas/ListResponse' } } } } },
        },
        post: {
          tags: ['Depots'],
          summary: 'Create a depot (admin only)',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/DepotInput' } } } },
          responses: { 201: { description: 'Depot created' }, 422: { description: 'Validation error' } },
        },
      },
      '/depots/{id}': {
        get: {
          tags: ['Depots'],
          summary: 'Get a depot by ID (both roles)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Depot found' }, 404: { description: 'Depot not found' } },
        },
        put: {
          tags: ['Depots'],
          summary: 'Update a depot (admin only)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/DepotInput' } } } },
          responses: { 200: { description: 'Depot updated' }, 404: { description: 'Not found' } },
        },
        delete: {
          tags: ['Depots'],
          summary: 'Delete a depot (admin only)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Depot deleted' } },
        },
      },

      // ── BUSES ──────────────────────────────────────────────────────────────────
      '/buses': {
        get: {
          tags: ['Buses'],
          summary: 'Get all buses (depot-scoped for depot_manager)',
          responses: { 200: { description: 'List of buses', content: { 'application/json': { schema: { $ref: '#/components/schemas/ListResponse' } } } } },
        },
        post: {
          tags: ['Buses'],
          summary: 'Create a bus. Setting status to inactive/breakdown auto-flags schedules',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/BusInput' } } } },
          responses: { 201: { description: 'Bus created' }, 409: { description: 'Bus number already exists' }, 422: { description: 'Validation error' } },
        },
      },
      '/buses/{id}': {
        get: {
          tags: ['Buses'],
          summary: 'Get a bus by ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Bus found' }, 404: { description: 'Bus not found' } },
        },
        put: {
          tags: ['Buses'],
          summary: 'Update a bus. Status → inactive/breakdown auto-flags active schedules',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/BusInput' } } } },
          responses: { 200: { description: 'Bus updated' }, 404: { description: 'Not found' } },
        },
        delete: {
          tags: ['Buses'],
          summary: 'Delete a bus',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Bus deleted' } },
        },
      },
      '/buses/maintenance-status/{id}': {
        get: {
          tags: ['Buses'],
          summary: 'Get maintenance status of a bus (isOverdue, isDueSoon)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            200: {
              description: 'Maintenance status',
              content: {
                'application/json': {
                  schema: {
                    properties: {
                      busId: { type: 'string' }, busNumber: { type: 'string' },
                      lastServiceDate: { type: 'string' }, nextServiceDue: { type: 'string' },
                      isOverdue: { type: 'boolean' }, isDueSoon: { type: 'boolean' }, status: { type: 'string' },
                    },
                  },
                },
              },
            },
          },
        },
      },

      // ── DRIVERS ────────────────────────────────────────────────────────────────
      '/drivers': {
        get: { tags: ['Drivers'], summary: 'Get all drivers (depot-scoped)', responses: { 200: { description: 'List of drivers' } } },
        post: {
          tags: ['Drivers'],
          summary: 'Create a driver',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/DriverInput' } } } },
          responses: { 201: { description: 'Driver created' }, 409: { description: 'License number already exists' }, 422: { description: 'Validation error' } },
        },
      },
      '/drivers/{id}': {
        get: { tags: ['Drivers'], summary: 'Get a driver by ID', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Driver found' }, 404: { description: 'Not found' } } },
        put: { tags: ['Drivers'], summary: 'Update a driver', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/DriverInput' } } } }, responses: { 200: { description: 'Driver updated' } } },
        delete: { tags: ['Drivers'], summary: 'Delete a driver', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Driver deleted' } } },
      },

      // ── CONDUCTORS ─────────────────────────────────────────────────────────────
      '/conductors': {
        get: { tags: ['Conductors'], summary: 'Get all conductors (depot-scoped)', responses: { 200: { description: 'List of conductors' } } },
        post: {
          tags: ['Conductors'],
          summary: 'Create a conductor',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ConductorInput' } } } },
          responses: { 201: { description: 'Conductor created' }, 422: { description: 'Validation error' } },
        },
      },
      '/conductors/{id}': {
        get: { tags: ['Conductors'], summary: 'Get a conductor by ID', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Conductor found' }, 404: { description: 'Not found' } } },
        put: { tags: ['Conductors'], summary: 'Update a conductor', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/ConductorInput' } } } }, responses: { 200: { description: 'Conductor updated' } } },
        delete: { tags: ['Conductors'], summary: 'Delete a conductor', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Conductor deleted' } } },
      },

      // ── ROUTES ─────────────────────────────────────────────────────────────────
      '/routes': {
        get: { tags: ['Routes'], summary: 'Get all routes (both roles)', responses: { 200: { description: 'List of routes' } } },
        post: {
          tags: ['Routes'],
          summary: 'Create a route (admin only)',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RouteInput' } } } },
          responses: { 201: { description: 'Route created' }, 422: { description: 'Validation error' } },
        },
      },
      '/routes/{id}': {
        get: { tags: ['Routes'], summary: 'Get a route by ID (both roles)', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Route found' }, 404: { description: 'Not found' } } },
        put: { tags: ['Routes'], summary: 'Update a route (admin only)', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/RouteInput' } } } }, responses: { 200: { description: 'Route updated' } } },
        delete: { tags: ['Routes'], summary: 'Delete a route (admin only)', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Route deleted' } } },
      },

      // ── SCHEDULES ──────────────────────────────────────────────────────────────
      '/schedules': {
        get: { tags: ['Schedules'], summary: 'Get all schedules (depot-scoped)', responses: { 200: { description: 'List of schedules', content: { 'application/json': { schema: { $ref: '#/components/schemas/ListResponse' } } } } } },
        post: {
          tags: ['Schedules'],
          summary: 'Create a schedule. Runs 1-hour buffer conflict check on bus/driver/conductor',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ScheduleInput' } } } },
          responses: {
            201: { description: 'Schedule created', content: { 'application/json': { schema: { allOf: [{ $ref: '#/components/schemas/SuccessResponse' }, { properties: { data: { $ref: '#/components/schemas/Schedule' } } }] } } } },
            400: { description: 'Bus not active' },
            409: {
              description: 'Scheduling conflict',
              content: {
                'application/json': {
                  schema: {
                    properties: {
                      success: { type: 'boolean', example: false },
                      message: { type: 'string', example: 'Scheduling conflict detected' },
                      conflicts: { type: 'array', items: { type: 'string' } },
                    },
                  },
                },
              },
            },
            422: { description: 'Validation error' },
          },
        },
      },
      '/schedules/flagged': {
        get: {
          tags: ['Schedules'],
          summary: 'Get schedules flagged for reassignment (bus broke down / went inactive)',
          responses: { 200: { description: 'Flagged schedules' } },
        },
      },
      '/schedules/{id}': {
        get: { tags: ['Schedules'], summary: 'Get a schedule by ID', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Schedule found' }, 404: { description: 'Not found' } } },
        put: {
          tags: ['Schedules'],
          summary: 'Update a schedule. Re-runs conflict check if bus/driver/conductor/time changes. Clears flag if reassigned',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/ScheduleInput' } } } },
          responses: { 200: { description: 'Schedule updated' }, 409: { description: 'Conflict detected' } },
        },
        delete: { tags: ['Schedules'], summary: 'Delete a schedule', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Schedule deleted' } } },
      },

      // ── MAINTENANCE ────────────────────────────────────────────────────────────
      '/maintenance': {
        get: { tags: ['Maintenance'], summary: 'Get all maintenance records (depot-scoped)', responses: { 200: { description: 'List of records' } } },
        post: {
          tags: ['Maintenance'],
          summary: 'Create a maintenance record. Auto-sets bus status: breakdown→"breakdown", others→"maintenance"',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/MaintenanceInput' } } } },
          responses: { 201: { description: 'Record created' }, 422: { description: 'Validation error' } },
        },
      },
      '/maintenance/due': {
        get: {
          tags: ['Maintenance'],
          summary: 'Get buses overdue or due within 7 days for service',
          responses: { 200: { description: 'Due buses list' } },
        },
      },
      '/maintenance/{id}': {
        get: { tags: ['Maintenance'], summary: 'Get a maintenance record by ID', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Record found' }, 404: { description: 'Not found' } } },
        put: {
          tags: ['Maintenance'],
          summary: 'Update a maintenance record. status→completed auto-sets bus→active and nextServiceDue to +1 month',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            content: {
              'application/json': {
                schema: {
                  properties: {
                    status: { type: 'string', enum: ['scheduled', 'in_progress', 'completed'] },
                    completedDate: { type: 'string', format: 'date' },
                    cost: { type: 'number' },
                    description: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: { 200: { description: 'Record updated' }, 404: { description: 'Not found' } },
        },
        delete: { tags: ['Maintenance'], summary: 'Delete a maintenance record', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Record deleted' } } },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const supertest_1 = __importDefault(require("supertest"));
const app_module_1 = require("../../app.module");
const common_1 = require("@nestjs/common");
describe('Rural Producers System (e2e)', () => {
    let app;
    beforeEach(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(new common_1.ValidationPipe());
        await app.init();
    });
    afterEach(async () => {
        await app.close();
    });
    describe('/health (GET)', () => {
        it('should return 404 for unknown endpoints', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/health')
                .expect(404);
        });
    });
    describe('/producers (GET)', () => {
        it('should return producers list', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/producers')
                .expect(200)
                .expect((res) => {
                expect(res.body).toHaveProperty('data');
                expect(res.body).toHaveProperty('total');
                expect(res.body).toHaveProperty('page');
                expect(res.body).toHaveProperty('limit');
                expect(Array.isArray(res.body.data)).toBe(true);
            });
        });
        it('should handle pagination', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/producers?page=1&limit=5')
                .expect(200)
                .expect((res) => {
                expect(res.body.page).toBe(1);
                expect(res.body.limit).toBe(5);
            });
        });
        it('should handle search', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/producers?search=test')
                .expect(200);
        });
    });
    describe('/farms (GET)', () => {
        it('should return farms list', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/farms')
                .expect(200)
                .expect((res) => {
                expect(res.body).toHaveProperty('data');
                expect(res.body).toHaveProperty('total');
                expect(Array.isArray(res.body.data)).toBe(true);
            });
        });
    });
    describe('/crops (GET)', () => {
        it('should return crops list', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/crops')
                .expect(200)
                .expect((res) => {
                expect(res.body).toHaveProperty('data');
                expect(res.body).toHaveProperty('total');
                expect(Array.isArray(res.body.data)).toBe(true);
            });
        });
    });
    describe('/dashboard (GET)', () => {
        it('should return dashboard statistics', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/dashboard')
                .expect(200)
                .expect((res) => {
                expect(res.body).toHaveProperty('summary');
                expect(res.body).toHaveProperty('landUse');
                expect(res.body).toHaveProperty('distributions');
                expect(res.body).toHaveProperty('metrics');
            });
        });
        it('should return recent activity', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/dashboard/activity')
                .expect(200)
                .expect((res) => {
                expect(res.body).toHaveProperty('recentProducers');
                expect(res.body).toHaveProperty('recentFarms');
                expect(res.body).toHaveProperty('recentCrops');
            });
        });
    });
    describe('/validation (GET)', () => {
        it('should validate valid CPF', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/validation/cpf/11144477735')
                .expect(200)
                .expect((res) => {
                expect(res.body).toHaveProperty('valid', true);
                expect(res.body).toHaveProperty('formatted');
            });
        });
        it('should reject invalid CPF', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/validation/cpf/12345678901')
                .expect(200)
                .expect((res) => {
                expect(res.body.valid).toBe(false);
            });
        });
        it('should validate valid CNPJ', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/validation/cnpj/11222333000181')
                .expect(200)
                .expect((res) => {
                expect(res.body).toHaveProperty('valid', true);
                expect(res.body).toHaveProperty('formatted');
            });
        });
        it('should reject invalid CNPJ', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/validation/cnpj/12345678000199')
                .expect(200)
                .expect((res) => {
                expect(res.body.valid).toBe(false);
            });
        });
    });
    describe('CRUD Operations Integration', () => {
        let createdProducerId;
        let createdFarmId;
        let createdCropId;
        const uniqueId = Date.now();
        const testProducer = {
            cpfCnpj: '98765432109',
            name: `Test Producer E2E ${uniqueId}`,
            email: `test${uniqueId}@e2e.com`,
            phone: '11999999999',
            type: 'INDIVIDUAL',
        };
        const testFarm = {
            name: 'Test Farm E2E',
            city: 'Test City',
            state: 'SP',
            totalArea: 1000,
            cultivableArea: 700,
            vegetationArea: 200,
        };
        const testCrop = {
            harvestYear: 2024,
            cultureType: 'Test Culture',
            plantedArea: 100,
            plantedDate: '2024-01-01',
            harvestDate: '2024-06-01',
            productivity: 5.0,
        };
        it('should create a producer', async () => {
            try {
                const searchResponse = await (0, supertest_1.default)(app.getHttpServer())
                    .get('/producers')
                    .query({ search: testProducer.cpfCnpj });
                if (searchResponse.body.data && searchResponse.body.data.length > 0) {
                    const existingProducer = searchResponse.body.data.find((p) => p.cpfCnpj === testProducer.cpfCnpj);
                    if (existingProducer) {
                        const farmsResponse = await (0, supertest_1.default)(app.getHttpServer())
                            .get('/farms')
                            .query({ producerId: existingProducer.id });
                        for (const farm of farmsResponse.body.data || []) {
                            const cropsResponse = await (0, supertest_1.default)(app.getHttpServer())
                                .get('/crops')
                                .query({ farmId: farm.id });
                            for (const crop of cropsResponse.body.data || []) {
                                await (0, supertest_1.default)(app.getHttpServer()).delete(`/crops/${crop.id}`);
                            }
                            await (0, supertest_1.default)(app.getHttpServer()).delete(`/farms/${farm.id}`);
                        }
                        await (0, supertest_1.default)(app.getHttpServer()).delete(`/producers/${existingProducer.id}`);
                    }
                }
            }
            catch (error) {
            }
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .post('/producers')
                .send(testProducer)
                .expect(201);
            expect(response.body).toHaveProperty('id');
            expect(response.body.name).toBe(testProducer.name);
            createdProducerId = response.body.id;
        });
        it('should create a farm for the producer', async () => {
            const farmData = {
                ...testFarm,
                producerId: createdProducerId,
            };
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .post('/farms')
                .send(farmData)
                .expect(201);
            expect(response.body).toHaveProperty('id');
            expect(response.body.name).toBe(testFarm.name);
            createdFarmId = response.body.id;
        });
        it('should create a crop for the farm', async () => {
            const cropData = {
                ...testCrop,
                farmId: createdFarmId,
            };
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .post('/crops')
                .send(cropData)
                .expect(201);
            expect(response.body).toHaveProperty('id');
            expect(response.body.cultureType).toBe(testCrop.cultureType);
            createdCropId = response.body.id;
        });
        it('should get the created producer', async () => {
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .get(`/producers/${createdProducerId}`)
                .expect(200);
            expect(response.body.id).toBe(createdProducerId);
            expect(response.body.name).toBe(testProducer.name);
        });
        it('should get the created farm', async () => {
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .get(`/farms/${createdFarmId}`)
                .expect(200);
            expect(response.body.id).toBe(createdFarmId);
            expect(response.body.name).toBe(testFarm.name);
        });
        it('should get the created crop', async () => {
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .get(`/crops/${createdCropId}`)
                .expect(200);
            expect(response.body.id).toBe(createdCropId);
            expect(response.body.cultureType).toBe(testCrop.cultureType);
        });
        it('should update the producer', async () => {
            const updateData = { name: 'Updated Producer E2E' };
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .patch(`/producers/${createdProducerId}`)
                .send(updateData)
                .expect(200);
            expect(response.body.name).toBe(updateData.name);
        });
        it('should update the farm', async () => {
            const updateData = { name: 'Updated Farm E2E' };
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .patch(`/farms/${createdFarmId}`)
                .send(updateData)
                .expect(200);
            expect(response.body.name).toBe(updateData.name);
        });
        it('should update the crop', async () => {
            const updateData = { cultureType: 'Updated Culture' };
            const response = await (0, supertest_1.default)(app.getHttpServer())
                .patch(`/crops/${createdCropId}`)
                .send(updateData)
                .expect(200);
            expect(response.body.cultureType).toBe(updateData.cultureType);
        });
        it('should delete entities in correct order', async () => {
            await (0, supertest_1.default)(app.getHttpServer())
                .delete(`/crops/${createdCropId}`)
                .expect(200);
            await (0, supertest_1.default)(app.getHttpServer())
                .delete(`/farms/${createdFarmId}`)
                .expect(200);
            await (0, supertest_1.default)(app.getHttpServer())
                .delete(`/producers/${createdProducerId}`)
                .expect(200);
            await (0, supertest_1.default)(app.getHttpServer())
                .get(`/producers/${createdProducerId}`)
                .expect(404);
        });
    });
    describe('Data Validation E2E', () => {
        it('should reject producer with invalid CPF', () => {
            const invalidProducer = {
                cpfCnpj: '12345678901',
                name: 'Invalid Producer',
                email: 'invalid@test.com',
                type: 'INDIVIDUAL',
            };
            return (0, supertest_1.default)(app.getHttpServer())
                .post('/producers')
                .send(invalidProducer)
                .expect(400);
        });
        it('should reject farm with invalid area constraints', () => {
            const invalidFarm = {
                name: 'Invalid Farm',
                city: 'Test City',
                state: 'SP',
                totalArea: 100,
                cultivableArea: 80,
                vegetationArea: 30,
                producerId: 'some-id',
            };
            return (0, supertest_1.default)(app.getHttpServer())
                .post('/farms')
                .send(invalidFarm)
                .expect(400);
        });
        it('should reject crop with excessive planted area', () => {
            const invalidCrop = {
                harvestYear: 2024,
                cultureType: 'Test Culture',
                plantedArea: 1000,
                farmId: 'some-id',
            };
            return (0, supertest_1.default)(app.getHttpServer())
                .post('/crops')
                .send(invalidCrop)
                .expect(400);
        });
    });
    describe('API Error Handling', () => {
        it('should return 400 for non-existent producer ID', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/producers/non-existent-id')
                .expect(400);
        });
        it('should return 400 for non-existent farm ID', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/farms/non-existent-id')
                .expect(400);
        });
        it('should return 400 for non-existent crop ID', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/crops/non-existent-id')
                .expect(400);
        });
        it('should return 400 for invalid UUID format', () => {
            return (0, supertest_1.default)(app.getHttpServer())
                .get('/producers/invalid-uuid')
                .expect(400);
        });
    });
    describe('API Performance and Structure', () => {
        it('should return paginated results within reasonable time', async () => {
            const start = Date.now();
            await (0, supertest_1.default)(app.getHttpServer())
                .get('/producers?page=1&limit=10')
                .expect(200);
            const duration = Date.now() - start;
            expect(duration).toBeLessThan(5000);
        });
        it('should handle concurrent requests', async () => {
            const requests = Array(5).fill(null).map(() => (0, supertest_1.default)(app.getHttpServer())
                .get('/dashboard')
                .expect(200));
            const responses = await Promise.all(requests);
            responses.forEach(response => {
                expect(response.body).toHaveProperty('summary');
            });
        });
        it('should maintain consistent API response structure', async () => {
            const endpoints = ['/producers', '/farms', '/crops'];
            for (const endpoint of endpoints) {
                const response = await (0, supertest_1.default)(app.getHttpServer())
                    .get(endpoint)
                    .expect(200);
                expect(response.body).toHaveProperty('data');
                expect(response.body).toHaveProperty('total');
                expect(response.body).toHaveProperty('page');
                expect(response.body).toHaveProperty('limit');
                expect(typeof response.body.total).toBe('number');
                expect(Array.isArray(response.body.data)).toBe(true);
            }
        });
    });
});
//# sourceMappingURL=app.e2e-spec.js.map
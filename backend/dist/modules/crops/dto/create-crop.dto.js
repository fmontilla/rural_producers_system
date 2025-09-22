"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateCropDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class CreateCropDto {
}
exports.CreateCropDto = CreateCropDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Ano da safra',
        example: 2024,
        minimum: 1900,
        maximum: 2100,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1900),
    (0, class_validator_1.Max)(2100),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    __metadata("design:type", Number)
], CreateCropDto.prototype, "harvestYear", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Tipo de cultura plantada',
        example: 'Soja',
        enum: ['Soja', 'Milho', 'Café', 'Algodão', 'Cana-de-açúcar', 'Feijão', 'Arroz', 'Trigo', 'Outros'],
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Length)(2, 100),
    __metadata("design:type", String)
], CreateCropDto.prototype, "cultureType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Área plantada em hectares',
        example: 50.5,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    __metadata("design:type", Number)
], CreateCropDto.prototype, "plantedArea", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Data do plantio (formato YYYY-MM-DD)',
        example: '2024-09-15',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateCropDto.prototype, "plantedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Data prevista da colheita (formato YYYY-MM-DD)',
        example: '2025-02-15',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateCropDto.prototype, "harvestDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Produtividade estimada em toneladas',
        example: 150.5,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseFloat(value) : undefined),
    __metadata("design:type", Number)
], CreateCropDto.prototype, "productivity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID da fazenda onde a cultura foi plantada',
        example: '50cd7233-980d-47cf-aefc-9e19d0b511b3',
    }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateCropDto.prototype, "farmId", void 0);
//# sourceMappingURL=create-crop.dto.js.map
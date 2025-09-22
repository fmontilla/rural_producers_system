"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCropDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_crop_dto_1 = require("./create-crop.dto");
class UpdateCropDto extends (0, swagger_1.PartialType)(create_crop_dto_1.CreateCropDto) {
}
exports.UpdateCropDto = UpdateCropDto;
//# sourceMappingURL=update-crop.dto.js.map
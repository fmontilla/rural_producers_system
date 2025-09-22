"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFarmDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_farm_dto_1 = require("./create-farm.dto");
class UpdateFarmDto extends (0, swagger_1.PartialType)(create_farm_dto_1.CreateFarmDto) {
}
exports.UpdateFarmDto = UpdateFarmDto;
//# sourceMappingURL=update-farm.dto.js.map
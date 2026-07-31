import { ObjectId } from "mongodb";

export function serializeObjectIds(data) {
  if (Array.isArray(data)) {
    return data.map(serializeObjectIds);
  }

  if (data && typeof data === "object") {
    const result = {};

    for (const [key, value] of Object.entries(data)) {
      if (key === "_id" && value instanceof ObjectId) {
        result.id = value.toHexString();
      } else {
        result[key] = serializeObjectIds(value);
      }
    }

    return result;
  }

  return data;
}

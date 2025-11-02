import JsonArrayMapper from "../../helpers/JsonArrayMapper";
import Permission from "./Permission";

export default class PermissionCollection extends JsonArrayMapper<Permission> {
    constructor(items: any[]) {
        super(items, Permission);
    }
}
import axios from "axios";
import { ClsService } from "nestjs-cls";

export class HttpClientService {
  constructor(private readonly cls: ClsService) {}

  async get(url: string) {
    const requestId = this.cls.get("requestId");

    return axios.get(url, {
      headers: {
        "x-request-id": requestId
      }
    });
  }

  async post(url: string, data: any) {
    const requestId = this.cls.get("requestId");

    return axios.post(url, data, {
      headers: {
        "x-request-id": requestId
      }
    });
  }
}

// This automatically adds requestId to every outgoing request.
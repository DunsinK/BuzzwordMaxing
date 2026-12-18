import http from "k6/http";
import { sleep } from "k6";

export const options = {
  stages: [
    { duration: "1m", target: 500 },
    { duration: "5m", target: 5000 },
    { duration: "1m", target: 0 },
  ],
};

export default function () {
  const response = http.get("http://localhost:8000/");
  sleep(1);
}
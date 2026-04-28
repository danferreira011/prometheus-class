import http from 'k6/http';
import { sleep } from 'k6';

export default function () {
  http.get('http://localhost:8080/Produto');
  sleep(1);
}

// teste simples: k6 run script.js

// teste com 10 usuários virtuais por 30 segundos: k6 run --vus 10 --duration 30s script.js

// teste com 50 usuários virtuais por 1 minuto: k6 run --vus 50 --duration 1m script.js

// teste com 100 usuários virtuais por 5 minutos: k6 run --vus 100 --duration 5m script.js
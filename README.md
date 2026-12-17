# Fraud Detection III

Explore transaction risk with the UltimateApp dashboard and Python backend.

The Python service is in [ultimate_fraud_backend.py](ultimate_fraud_backend.py). See the [implementation guide](ULTIMATE_COMPLETE_GUIDE.md) and [frontend](sparkov-app/).

[Hosted project](https://fraude-detection-3-jm85dghsf.vercel.app/)

## Local demo

Use a fresh Python environment and synthetic transactions.

```sh
python -m pip install -r requirements.txt
python ultimate_fraud_backend.py
```

Check [API health](http://localhost:5000/health). In a second terminal, run `cd sparkov-app`, `npm ci`, then `npm run dev`. Open the URL Vite prints. The dashboard can use simulated metrics and rule-based scoring.

The base installation supports rule-based scoring. Model training also needs scikit-learn. XGBoost is optional and requires an OpenMP runtime such as libomp on macOS. A successful health check only confirms that Flask is responding.

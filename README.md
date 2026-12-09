# Sales Reports

A static reports page with fictional sales data. The entry point is
`reports/index.html`, and its stylesheet is `reports/styles.css`.

## Run locally

From the repository root, use Python 3 to serve the reports directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory reports
```

Open [the reports page](http://127.0.0.1:8000/) and check that the table shows
four sample records under Date, Customer, Amount (USD), and Status.

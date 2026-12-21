window.DOLLARAMA_DATA = {
  "meta": {
    "title": "Dollarama operating model",
    "ticker": "TSX: DOL",
    "research_cutoff": "2026-12-21",
    "latest_actual_period_end": "2026-11-01",
    "status": "Historical statements and operating forecast. DCF and recommendation are pending.",
    "money_unit": "CAD_thousands",
    "money_unit_label": "CAD thousands",
    "currency": "CAD",
    "history_percent_storage": "Percentage points: 4.6 means 4.6%.",
    "assumption_percent_storage": "Decimal fractions: 0.0445 means 4.45%.",
    "source_count": 16,
    "forecast_note": "FY2027E combines 39 reported weeks with an estimated final quarter; FY2028E–FY2032E are full-year analyst forecasts.",
    "workbook": {
      "path": "model/Dollarama_Three_Statement_Model.xlsx",
      "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx"
    },
    "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
    "download_url": "https://github.com/321NERIN/dollarama-equity-valuation/raw/refs/heads/main/model/Dollarama_Three_Statement_Model.xlsx",
    "repository_url": "https://github.com/321NERIN/dollarama-equity-valuation",
    "refresh_command": "python3 scripts/build_demo_data.py",
    "no_market_inputs": true
  },
  "annualHistory": [
    {
      "fiscal_year": 2022,
      "label": "FY2022A",
      "period_end": "2022-01-30",
      "weeks": 52,
      "classification": "reported_annual",
      "provenance": {
        "revenue": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "net_income": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "cash_flow_operations": {
          "source_id": "DOL_MDA_FY2023",
          "title": "Dollarama Fiscal 2023 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2022/06/DOL-Q4FY23-MDA-EN-SEDAR.pdf",
          "printed_page": 12,
          "pdf_page": 12,
          "section": "Cash Flows for Fiscal 2023",
          "classification": "historical",
          "status": "reported_reclassified_comparative",
          "notes": "FY2023 FS Note 2 printed p6 / PDF p12 reclassifies interest paid from operating to financing; FY2022 CFO increased by CAD 93,335 thousand.",
          "supporting_source_ids": "DOL_FS_FY2023"
        },
        "cash_capex": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "canada_store_count": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "End-of-period Canadian stores only; excludes Dollarcity and Australia."
        },
        "canada_comparable_sales_growth": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Percentage points as reported (4.6 means 4.6%, not 0.046). Canadian stores; does not measure consolidated sales growth."
        },
        "gross_margin": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        }
      },
      "revenue": 4330761,
      "net_income": 663169,
      "cash_flow_operations": 1159218,
      "cash_capex": 159512,
      "canada_store_count": 1421,
      "canada_comparable_sales_growth": 1.7,
      "gross_margin": 43.9
    },
    {
      "fiscal_year": 2023,
      "label": "FY2023A",
      "period_end": "2023-01-29",
      "weeks": 52,
      "classification": "reported_annual",
      "provenance": {
        "revenue": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "net_income": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "cash_flow_operations": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 12,
          "pdf_page": 12,
          "section": "Cash Flows for Fiscal 2024",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "cash_capex": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "canada_store_count": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "End-of-period Canadian stores only; excludes Dollarcity and Australia."
        },
        "canada_comparable_sales_growth": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Percentage points as reported (4.6 means 4.6%, not 0.046). Canadian stores; does not measure consolidated sales growth."
        },
        "gross_margin": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        }
      },
      "revenue": 5052741,
      "net_income": 801863,
      "cash_flow_operations": 869043,
      "cash_capex": 156827,
      "canada_store_count": 1486,
      "canada_comparable_sales_growth": 12,
      "gross_margin": 43.5
    },
    {
      "fiscal_year": 2024,
      "label": "FY2024A",
      "period_end": "2024-01-28",
      "weeks": 52,
      "classification": "reported_annual",
      "provenance": {
        "revenue": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "net_income": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "cash_flow_operations": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 12,
          "pdf_page": 12,
          "section": "Cash Flows for Fiscal 2024",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "cash_capex": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "canada_store_count": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "End-of-period Canadian stores only; excludes Dollarcity and Australia."
        },
        "canada_comparable_sales_growth": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Percentage points as reported (4.6 means 4.6%, not 0.046). Canadian stores; does not measure consolidated sales growth."
        },
        "gross_margin": {
          "source_id": "DOL_MDA_FY2024",
          "title": "Dollarama Fiscal 2024 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        }
      },
      "revenue": 5867348,
      "net_income": 1010460,
      "cash_flow_operations": 1530954,
      "cash_capex": 278764,
      "canada_store_count": 1551,
      "canada_comparable_sales_growth": 12.8,
      "gross_margin": 44.5
    },
    {
      "fiscal_year": 2025,
      "label": "FY2025A",
      "period_end": "2025-02-02",
      "weeks": 53,
      "classification": "reported_annual",
      "provenance": {
        "revenue": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 6,
          "pdf_page": 6,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "net_income": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 6,
          "pdf_page": 6,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "cash_flow_operations": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 13,
          "pdf_page": 13,
          "section": "Cash Flows for Fiscal 2026",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "cash_capex": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 6,
          "pdf_page": 6,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_latest_cash_comparative",
          "notes": "Latest audited cash comparative: PP&E 212,828 + intangibles 30,622 = 243,450. Original capex 246,869 is retained separately. The 3,419 cash classification bridge offsets financing flows; company narrative explaining the change was not located."
        },
        "canada_store_count": {
          "source_id": "DOL_MDA_FY2025",
          "title": "Dollarama Fiscal 2025 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/06/Q4FY25-DOL-MDA-ENG.pdf",
          "printed_page": 7,
          "pdf_page": 7,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "End-of-period Canadian stores only; excludes Dollarcity and Australia."
        },
        "canada_comparable_sales_growth": {
          "source_id": "DOL_MDA_FY2025",
          "title": "Dollarama Fiscal 2025 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/06/Q4FY25-DOL-MDA-ENG.pdf",
          "printed_page": 10,
          "pdf_page": 10,
          "section": "Analysis of Results for Fiscal 2025 — Sales",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Percentage points as reported (4.6 means 4.6%, not 0.046). Canadian stores; does not measure consolidated sales growth. On a 52-week comparable basis despite 53-week fiscal year."
        },
        "gross_margin": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 6,
          "pdf_page": 6,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        }
      },
      "revenue": 6413145,
      "net_income": 1168545,
      "cash_flow_operations": 1644139,
      "cash_capex": 243450,
      "canada_store_count": 1616,
      "canada_comparable_sales_growth": 4.6,
      "gross_margin": 45.1
    },
    {
      "fiscal_year": 2026,
      "label": "FY2026A",
      "period_end": "2026-02-01",
      "weeks": 52,
      "classification": "reported_annual",
      "provenance": {
        "revenue": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 6,
          "pdf_page": 6,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Consolidated Canada and Australia; Australia included from July 22, 2025. Dollarcity remains equity-accounted."
        },
        "net_income": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 6,
          "pdf_page": 6,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Consolidated Canada and Australia; Australia included from July 22, 2025. Dollarcity remains equity-accounted."
        },
        "cash_flow_operations": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 13,
          "pdf_page": 13,
          "section": "Cash Flows for Fiscal 2026",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Consolidated Canada and Australia; Australia included from July 22, 2025. Dollarcity remains equity-accounted."
        },
        "cash_capex": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 6,
          "pdf_page": 6,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Consolidated Canada and Australia; Australia included from July 22, 2025. Dollarcity remains equity-accounted."
        },
        "canada_store_count": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 8,
          "pdf_page": 8,
          "section": "Selected Segmented Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "End-of-period Canadian stores only; excludes Dollarcity and Australia."
        },
        "canada_comparable_sales_growth": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 8,
          "pdf_page": 8,
          "section": "Selected Segmented Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Percentage points as reported (4.6 means 4.6%, not 0.046). Canadian stores; does not measure consolidated sales growth. On a 52-week comparable basis."
        },
        "gross_margin": {
          "source_id": "DOL_MDA_FY2026",
          "title": "Dollarama Fiscal 2026 MD&A",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
          "printed_page": 6,
          "pdf_page": 6,
          "section": "Selected Consolidated Financial Information",
          "classification": "historical",
          "status": "reported_verified",
          "notes": "Consolidated Canada and Australia; Australia included from July 22, 2025. Dollarcity remains equity-accounted."
        }
      },
      "revenue": 7255754,
      "net_income": 1309438,
      "cash_flow_operations": 1761156,
      "cash_capex": 272781,
      "canada_store_count": 1691,
      "canada_comparable_sales_growth": 4.2,
      "gross_margin": 45
    }
  ],
  "forecast": [
    {
      "fiscal_year": 2027,
      "revenue": 8201724.2523273,
      "net_income": 1386204.3447724497,
      "cash_flow_operations": 1915647.1934131326,
      "cash_capex": 495014.6202076923,
      "lease_cash_payments": 467964.21786242037,
      "cash": 558715.9715930199,
      "total_assets": 8666674.40629013,
      "total_liabilities_equity": 8666674.406290133,
      "source_classification": "analyst_forecast_with_reported_YTD_for_FY2027",
      "classification": "analyst_forecast",
      "label": "FY2027E",
      "period_basis": "39 reported weeks plus an estimated final quarter",
      "provenance": {
        "summary": {
          "path": "reports/forecast_summary.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/forecast_summary.json"
        },
        "workbook": {
          "path": "model/Dollarama_Three_Statement_Model.xlsx",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx"
        },
        "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
        "assumptions": {
          "path": "data/processed/forecast_assumptions.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json"
        },
        "cells": {
          "revenue": {
            "sheet": "Summary",
            "cell": "H10",
            "formula": "='Forecast IS'!F13"
          },
          "net_income": {
            "sheet": "Summary",
            "cell": "H13",
            "formula": "='Forecast IS'!F38"
          },
          "cash_flow_operations": {
            "sheet": "Summary",
            "cell": "H16",
            "formula": "='Forecast CF'!F24"
          },
          "cash_capex": {
            "sheet": "Summary",
            "cell": "H17",
            "formula": "='Operating Model'!F56"
          },
          "lease_cash_payments": {
            "sheet": "Summary",
            "cell": "H18",
            "formula": "='Capital'!F37"
          },
          "cash": {
            "sheet": "Summary",
            "cell": "H21",
            "formula": "='Forecast BS'!F13"
          }
        }
      }
    },
    {
      "fiscal_year": 2028,
      "revenue": 8838152.148563307,
      "net_income": 1484308.6935625866,
      "cash_flow_operations": 2052283.173564118,
      "cash_capex": 405333.50706803205,
      "lease_cash_payments": 509020.98969389603,
      "cash": 1493926.6514698765,
      "total_assets": 10158813.58581125,
      "total_liabilities_equity": 10158813.58581125,
      "source_classification": "analyst_forecast_with_reported_YTD_for_FY2027",
      "classification": "analyst_forecast",
      "label": "FY2028E",
      "period_basis": "Full-year analyst forecast",
      "provenance": {
        "summary": {
          "path": "reports/forecast_summary.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/forecast_summary.json"
        },
        "workbook": {
          "path": "model/Dollarama_Three_Statement_Model.xlsx",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx"
        },
        "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
        "assumptions": {
          "path": "data/processed/forecast_assumptions.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json"
        },
        "cells": {
          "revenue": {
            "sheet": "Summary",
            "cell": "I10",
            "formula": "='Forecast IS'!G13"
          },
          "net_income": {
            "sheet": "Summary",
            "cell": "I13",
            "formula": "='Forecast IS'!G38"
          },
          "cash_flow_operations": {
            "sheet": "Summary",
            "cell": "I16",
            "formula": "='Forecast CF'!G24"
          },
          "cash_capex": {
            "sheet": "Summary",
            "cell": "I17",
            "formula": "='Operating Model'!G56"
          },
          "lease_cash_payments": {
            "sheet": "Summary",
            "cell": "I18",
            "formula": "='Capital'!G37"
          },
          "cash": {
            "sheet": "Summary",
            "cell": "I21",
            "formula": "='Forecast BS'!G13"
          }
        }
      }
    },
    {
      "fiscal_year": 2029,
      "revenue": 9465593.542035226,
      "net_income": 1643245.57195905,
      "cash_flow_operations": 2222170.2928443444,
      "cash_capex": 374739.57516178605,
      "lease_cash_payments": 524082.05300351843,
      "cash": 2623928.6304977164,
      "total_assets": 11820486.564562181,
      "total_liabilities_equity": 11820486.564562183,
      "source_classification": "analyst_forecast_with_reported_YTD_for_FY2027",
      "classification": "analyst_forecast",
      "label": "FY2029E",
      "period_basis": "Full-year analyst forecast",
      "provenance": {
        "summary": {
          "path": "reports/forecast_summary.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/forecast_summary.json"
        },
        "workbook": {
          "path": "model/Dollarama_Three_Statement_Model.xlsx",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx"
        },
        "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
        "assumptions": {
          "path": "data/processed/forecast_assumptions.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json"
        },
        "cells": {
          "revenue": {
            "sheet": "Summary",
            "cell": "J10",
            "formula": "='Forecast IS'!H13"
          },
          "net_income": {
            "sheet": "Summary",
            "cell": "J13",
            "formula": "='Forecast IS'!H38"
          },
          "cash_flow_operations": {
            "sheet": "Summary",
            "cell": "J16",
            "formula": "='Forecast CF'!H24"
          },
          "cash_capex": {
            "sheet": "Summary",
            "cell": "J17",
            "formula": "='Operating Model'!H56"
          },
          "lease_cash_payments": {
            "sheet": "Summary",
            "cell": "J18",
            "formula": "='Capital'!H37"
          },
          "cash": {
            "sheet": "Summary",
            "cell": "J21",
            "formula": "='Forecast BS'!H13"
          }
        }
      }
    },
    {
      "fiscal_year": 2030,
      "revenue": 10298678.195182478,
      "net_income": 1825990.6689938921,
      "cash_flow_operations": 2431057.4953586995,
      "cash_capex": 360320.50031542254,
      "lease_cash_payments": 553861.7997058821,
      "cash": 3952980.241753407,
      "total_assets": 13675222.951117843,
      "total_liabilities_equity": 13675222.951117843,
      "source_classification": "analyst_forecast_with_reported_YTD_for_FY2027",
      "classification": "analyst_forecast",
      "label": "FY2030E",
      "period_basis": "Full-year analyst forecast",
      "provenance": {
        "summary": {
          "path": "reports/forecast_summary.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/forecast_summary.json"
        },
        "workbook": {
          "path": "model/Dollarama_Three_Statement_Model.xlsx",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx"
        },
        "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
        "assumptions": {
          "path": "data/processed/forecast_assumptions.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json"
        },
        "cells": {
          "revenue": {
            "sheet": "Summary",
            "cell": "K10",
            "formula": "='Forecast IS'!I13"
          },
          "net_income": {
            "sheet": "Summary",
            "cell": "K13",
            "formula": "='Forecast IS'!I38"
          },
          "cash_flow_operations": {
            "sheet": "Summary",
            "cell": "K16",
            "formula": "='Forecast CF'!I24"
          },
          "cash_capex": {
            "sheet": "Summary",
            "cell": "K17",
            "formula": "='Operating Model'!I56"
          },
          "lease_cash_payments": {
            "sheet": "Summary",
            "cell": "K18",
            "formula": "='Capital'!I37"
          },
          "cash": {
            "sheet": "Summary",
            "cell": "K21",
            "formula": "='Forecast BS'!I13"
          }
        }
      }
    },
    {
      "fiscal_year": 2031,
      "revenue": 10696469.008486625,
      "net_income": 1942484.620209002,
      "cash_flow_operations": 2540797.045209972,
      "cash_capex": 344704.8834828444,
      "lease_cash_payments": 564287.9734724795,
      "cash": 5405999.750453303,
      "total_assets": 15637246.23807342,
      "total_liabilities_equity": 15637246.238073422,
      "source_classification": "analyst_forecast_with_reported_YTD_for_FY2027",
      "classification": "analyst_forecast",
      "label": "FY2031E",
      "period_basis": "Full-year analyst forecast",
      "provenance": {
        "summary": {
          "path": "reports/forecast_summary.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/forecast_summary.json"
        },
        "workbook": {
          "path": "model/Dollarama_Three_Statement_Model.xlsx",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx"
        },
        "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
        "assumptions": {
          "path": "data/processed/forecast_assumptions.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json"
        },
        "cells": {
          "revenue": {
            "sheet": "Summary",
            "cell": "L10",
            "formula": "='Forecast IS'!J13"
          },
          "net_income": {
            "sheet": "Summary",
            "cell": "L13",
            "formula": "='Forecast IS'!J38"
          },
          "cash_flow_operations": {
            "sheet": "Summary",
            "cell": "L16",
            "formula": "='Forecast CF'!J24"
          },
          "cash_capex": {
            "sheet": "Summary",
            "cell": "L17",
            "formula": "='Operating Model'!J56"
          },
          "lease_cash_payments": {
            "sheet": "Summary",
            "cell": "L18",
            "formula": "='Capital'!J37"
          },
          "cash": {
            "sheet": "Summary",
            "cell": "L21",
            "formula": "='Forecast BS'!J13"
          }
        }
      }
    },
    {
      "fiscal_year": 2032,
      "revenue": 11299474.449899089,
      "net_income": 2105300.8950769524,
      "cash_flow_operations": 2720421.178588451,
      "cash_capex": 352065.191951231,
      "lease_cash_payments": 588076.5414426666,
      "cash": 7001864.446496004,
      "total_assets": 17760476.395623308,
      "total_liabilities_equity": 17760476.395623308,
      "source_classification": "analyst_forecast_with_reported_YTD_for_FY2027",
      "classification": "analyst_forecast",
      "label": "FY2032E",
      "period_basis": "Full-year analyst forecast",
      "provenance": {
        "summary": {
          "path": "reports/forecast_summary.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/forecast_summary.json"
        },
        "workbook": {
          "path": "model/Dollarama_Three_Statement_Model.xlsx",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx"
        },
        "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
        "assumptions": {
          "path": "data/processed/forecast_assumptions.json",
          "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json"
        },
        "cells": {
          "revenue": {
            "sheet": "Summary",
            "cell": "M10",
            "formula": "='Forecast IS'!K13"
          },
          "net_income": {
            "sheet": "Summary",
            "cell": "M13",
            "formula": "='Forecast IS'!K38"
          },
          "cash_flow_operations": {
            "sheet": "Summary",
            "cell": "M16",
            "formula": "='Forecast CF'!K24"
          },
          "cash_capex": {
            "sheet": "Summary",
            "cell": "M17",
            "formula": "='Operating Model'!K56"
          },
          "lease_cash_payments": {
            "sheet": "Summary",
            "cell": "M18",
            "formula": "='Capital'!K37"
          },
          "cash": {
            "sheet": "Summary",
            "cell": "M21",
            "formula": "='Forecast BS'!K13"
          }
        }
      }
    }
  ],
  "segments": {
    "annual": [
      {
        "fiscal_year": 2026,
        "label": "FY2026A",
        "scope": "Canada",
        "period_end": "2026-02-01",
        "classification": "reported_annual",
        "notes": "Australia includes only the post-acquisition period; Canada includes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "cost_of_sales": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "gross_profit": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "sga": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "standalone_da": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "operating_income": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "equity_accounted_income_raw": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "capital_expenditures": {
            "source_id": "DOL_MDA_FY2026",
            "title": "Dollarama Fiscal 2026 MD&A",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
            "printed_page": 8,
            "pdf_page": 8,
            "section": "Other Segmented Data and footnote (3)",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "EBITDA is issuer non-GAAP. Canada includes Dollarcity contribution; Australia is a post-acquisition partial year."
          },
          "store_count": {
            "source_id": "DOL_MDA_FY2026",
            "title": "Dollarama Fiscal 2026 MD&A",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
            "printed_page": 8,
            "pdf_page": 8,
            "section": "Other Segmented Data and footnote (3)",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "EBITDA is issuer non-GAAP. Canada includes Dollarcity contribution; Australia is a post-acquisition partial year."
          }
        },
        "revenue": 6800927,
        "cost_of_sales": 3698768,
        "gross_profit": 3102159,
        "sga": 980909,
        "standalone_da": 380608,
        "operating_income": 1932178,
        "equity_accounted_income_raw": -191536,
        "capital_expenditures": 252648,
        "store_count": 1691
      },
      {
        "fiscal_year": 2026,
        "label": "FY2026A",
        "scope": "Australia",
        "period_end": "2026-02-01",
        "classification": "reported_annual",
        "notes": "Australia includes only the post-acquisition period; Canada includes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "cost_of_sales": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "gross_profit": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "sga": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "standalone_da": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "operating_income": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026."
          },
          "equity_accounted_income_raw": {
            "source_id": "DOL_FS_FY2026",
            "title": "Dollarama FY2026 audited consolidated financial statements",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
            "printed_page": 53,
            "pdf_page": 60,
            "section": "Note 21 Segment Information",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "Canada segment includes Dollarcity equity income and derivatives. Australia covers July 22, 2025 to February 1, 2026. Source displays a dash, represented as zero."
          },
          "capital_expenditures": {
            "source_id": "DOL_MDA_FY2026",
            "title": "Dollarama Fiscal 2026 MD&A",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
            "printed_page": 8,
            "pdf_page": 8,
            "section": "Other Segmented Data and footnote (3)",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "EBITDA is issuer non-GAAP. Canada includes Dollarcity contribution; Australia is a post-acquisition partial year."
          },
          "store_count": {
            "source_id": "DOL_MDA_FY2026",
            "title": "Dollarama Fiscal 2026 MD&A",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
            "printed_page": 8,
            "pdf_page": 8,
            "section": "Other Segmented Data and footnote (3)",
            "classification": "historical",
            "status": "reported_verified",
            "notes": "EBITDA is issuer non-GAAP. Canada includes Dollarcity contribution; Australia is a post-acquisition partial year."
          }
        },
        "revenue": 454827,
        "cost_of_sales": 288321,
        "gross_profit": 166506,
        "sga": 112380,
        "standalone_da": 48445,
        "operating_income": 5681,
        "equity_accounted_income_raw": 0,
        "capital_expenditures": 20133,
        "store_count": 402
      }
    ],
    "interim": [
      {
        "fiscal_year": 2027,
        "label": "Q3 FY2027 YTD",
        "scope": "Canada",
        "period_end": "2026-11-01",
        "classification": "reported_interim",
        "notes": "39-week actual flows; store count is a period-end balance. Canada includes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "cost_of_sales": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "gross_profit": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "sga": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "standalone_da": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "operating_income": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "equity_accounted_income_raw": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "capital_expenditures": {
            "source_id": "DOL_MDA_Q3FY2027",
            "title": "Dollarama Q3 FY2027 MD&A",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-MDA-ENG.pdf",
            "printed_page": 8,
            "pdf_page": 8,
            "section": "Selected Segmented Financial Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Store counts are period-end balances; capex and EBITDA are for the 39-week period. EBITDA is issuer non-GAAP."
          },
          "store_count": {
            "source_id": "DOL_MDA_Q3FY2027",
            "title": "Dollarama Q3 FY2027 MD&A",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-MDA-ENG.pdf",
            "printed_page": 8,
            "pdf_page": 8,
            "section": "Selected Segmented Financial Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Store counts are period-end balances; capex and EBITDA are for the 39-week period. EBITDA is issuer non-GAAP."
          }
        },
        "revenue": 5345540,
        "cost_of_sales": 2906910,
        "gross_profit": 2438630,
        "sga": 768730,
        "standalone_da": 305148,
        "operating_income": 1521567,
        "equity_accounted_income_raw": -156815,
        "capital_expenditures": 300040,
        "store_count": 1755
      },
      {
        "fiscal_year": 2027,
        "label": "Q3 FY2027 YTD",
        "scope": "Australia",
        "period_end": "2026-11-01",
        "classification": "reported_interim",
        "notes": "39-week actual flows; store count is a period-end balance. Canada includes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "cost_of_sales": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "gross_profit": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "sga": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "standalone_da": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "operating_income": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period."
          },
          "equity_accounted_income_raw": {
            "source_id": "DOL_FS_Q3FY2027",
            "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
            "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
            "printed_page": 23,
            "pdf_page": 24,
            "section": "Note 17 Segment Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Current 39-week period. Canada includes Dollarcity contribution; Australia includes a full current YTD operating period. Source displays dash, stored as zero."
          },
          "capital_expenditures": {
            "source_id": "DOL_MDA_Q3FY2027",
            "title": "Dollarama Q3 FY2027 MD&A",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-MDA-ENG.pdf",
            "printed_page": 9,
            "pdf_page": 9,
            "section": "Selected Segmented Financial Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Store counts are period-end balances; capex and EBITDA are for the 39-week period. EBITDA is issuer non-GAAP."
          },
          "store_count": {
            "source_id": "DOL_MDA_Q3FY2027",
            "title": "Dollarama Q3 FY2027 MD&A",
            "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-MDA-ENG.pdf",
            "printed_page": 9,
            "pdf_page": 9,
            "section": "Selected Segmented Financial Information",
            "classification": "historical_interim",
            "status": "reported_verified",
            "notes": "Store counts are period-end balances; capex and EBITDA are for the 39-week period. EBITDA is issuer non-GAAP."
          }
        },
        "revenue": 564744,
        "cost_of_sales": 384769,
        "gross_profit": 179975,
        "sga": 161791,
        "standalone_da": 75820,
        "operating_income": -57636,
        "equity_accounted_income_raw": 0,
        "capital_expenditures": 77820,
        "store_count": 416
      }
    ],
    "forecast": [
      {
        "fiscal_year": 2027,
        "label": "FY2027E",
        "scope": "Canada",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F19",
            "formula": "=SUM(D19:E19)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F21",
            "formula": "=SUM(D21:E21)",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F23",
            "formula": "=SUM(D23:E23)",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F24",
            "formula": "=SUM(D24:E24)",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F25",
            "formula": "=SUM(D25:E25)",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F26",
            "formula": "=SUM(D26:E26)",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F13",
            "formula": "=E13",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "F19",
              "F21"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 7415034.050250377,
        "gross_profit": 3373840.4928639214,
        "sga": 1064057.386210929,
        "standalone_da": 403683.8413514603,
        "operating_income": 1906099.265301532,
        "capital_expenditures": 395000,
        "store_count": 1761,
        "cost_of_sales": 4041193.557386455
      },
      {
        "fiscal_year": 2027,
        "label": "FY2027E",
        "scope": "Australia",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F35",
            "formula": "=SUM(D35:E35)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F37",
            "formula": "=SUM(D37:E37)",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F39",
            "formula": "=SUM(D39:E39)",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F40",
            "formula": "=SUM(D40:E40)",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F41",
            "formula": "=SUM(D41:E41)",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F42",
            "formula": "=SUM(D42:E42)",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "F30",
            "formula": "=E30",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "F35",
              "F37"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 786690.2020769231,
        "gross_profit": 250997.78466461538,
        "sga": 228374.8606230769,
        "standalone_da": 100453.96033786508,
        "operating_income": -77831.03629632661,
        "capital_expenditures": 100014.62020769231,
        "store_count": 421,
        "cost_of_sales": 535692.4174123077
      },
      {
        "fiscal_year": 2028,
        "label": "FY2028E",
        "scope": "Canada",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G19",
            "formula": "=SUM(G17:G18)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G21",
            "formula": "=G19*'Assumptions'!G22",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G23",
            "formula": "=G19*'Assumptions'!G25",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G24",
            "formula": "='Capital'!G56-'Capital'!G57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G25",
            "formula": "=G21-G23-G24",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G26",
            "formula": "=G19*'Assumptions'!G31",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G13",
            "formula": "=G12+G14",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "G19",
              "G21"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 7974695.129804977,
        "gross_profit": 3628486.2840612647,
        "sga": 1148356.0986919166,
        "standalone_da": 435650.81791754486,
        "operating_income": 2044479.3674518033,
        "capital_expenditures": 318987.80519219907,
        "store_count": 1826,
        "cost_of_sales": 4346208.845743712
      },
      {
        "fiscal_year": 2028,
        "label": "FY2028E",
        "scope": "Australia",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G35",
            "formula": "=SUM(G33:G34)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G37",
            "formula": "=G35*G36",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G39",
            "formula": "=G35*G38",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G40",
            "formula": "='Capital'!G57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G41",
            "formula": "=G37-G39-G40",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G42",
            "formula": "=G35*'Assumptions'!G49",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "G30",
            "formula": "='Operating Model'!F30+G31",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "G35",
              "G37"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 863457.0187583298,
        "gross_profit": 284940.8161902488,
        "sga": 250402.53543991563,
        "standalone_da": 102189.6980300414,
        "operating_income": -67651.41727970821,
        "capital_expenditures": 86345.70187583298,
        "store_count": 456,
        "cost_of_sales": 578516.202568081
      },
      {
        "fiscal_year": 2029,
        "label": "FY2029E",
        "scope": "Canada",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H19",
            "formula": "=SUM(H17:H18)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H21",
            "formula": "=H19*'Assumptions'!H22",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H23",
            "formula": "=H19*'Assumptions'!H25",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H24",
            "formula": "='Capital'!H56-'Capital'!H57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H25",
            "formula": "=H21-H23-H24",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H26",
            "formula": "=H19*'Assumptions'!H31",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H13",
            "formula": "=H12+H14",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "H19",
              "H21"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 8500175.737800714,
        "gross_profit": 3859079.784961524,
        "sga": 1224025.3062433028,
        "standalone_da": 464445.4813657858,
        "operating_income": 2170608.9973524353,
        "capital_expenditures": 297506.15082302503,
        "store_count": 1886,
        "cost_of_sales": 4641095.95283919
      },
      {
        "fiscal_year": 2029,
        "label": "FY2029E",
        "scope": "Australia",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H35",
            "formula": "=SUM(H33:H34)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H37",
            "formula": "=H35*H36",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H39",
            "formula": "=H35*H38",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H40",
            "formula": "='Capital'!H57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H41",
            "formula": "=H37-H39-H40",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H42",
            "formula": "=H35*'Assumptions'!H49",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "H30",
            "formula": "='Operating Model'!G30+H31",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "H35",
              "H37"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 965417.804234513,
        "gross_profit": 333069.14246090694,
        "sga": 270316.9851856637,
        "standalone_da": 101951.44712907494,
        "operating_income": -39199.28985383168,
        "capital_expenditures": 77233.42433876103,
        "store_count": 496,
        "cost_of_sales": 632348.661773606
      },
      {
        "fiscal_year": 2030,
        "label": "FY2030E",
        "scope": "Canada",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I19",
            "formula": "=SUM(I17:I18)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I21",
            "formula": "=I19*'Assumptions'!I22",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I23",
            "formula": "=I19*'Assumptions'!I25",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I24",
            "formula": "='Capital'!I56-'Capital'!I57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I25",
            "formula": "=I21-I23-I24",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I26",
            "formula": "=I19*'Assumptions'!I31",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I13",
            "formula": "=I12+I14",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "I19",
              "I21"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 9200006.835554503,
        "gross_profit": 4158403.0896706353,
        "sga": 1334000.9911554027,
        "standalone_da": 503135.6068925763,
        "operating_income": 2321266.491622656,
        "capital_expenditures": 294400.2187377441,
        "store_count": 1941,
        "cost_of_sales": 5041603.745883867
      },
      {
        "fiscal_year": 2030,
        "label": "FY2030E",
        "scope": "Australia",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I35",
            "formula": "=SUM(I33:I34)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I37",
            "formula": "=I35*I36",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I39",
            "formula": "=I35*I38",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I40",
            "formula": "='Capital'!I57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I41",
            "formula": "=I37-I39-I40",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I42",
            "formula": "=I35*'Assumptions'!I49",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "I30",
            "formula": "='Operating Model'!H30+I31",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "I35",
              "I37"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 1098671.3596279745,
        "gross_profit": 395521.6894660708,
        "sga": 296641.26709955314,
        "standalone_da": 103051.87129125059,
        "operating_income": -4171.448924732933,
        "capital_expenditures": 65920.28157767847,
        "store_count": 536,
        "cost_of_sales": 703149.6701619036
      },
      {
        "fiscal_year": 2031,
        "label": "FY2031E",
        "scope": "Canada",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J19",
            "formula": "=SUM(J17:J18)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J21",
            "formula": "=J19*'Assumptions'!J22",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J23",
            "formula": "=J19*'Assumptions'!J25",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J24",
            "formula": "='Capital'!J56-'Capital'!J57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J25",
            "formula": "=J21-J23-J24",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J26",
            "formula": "=J19*'Assumptions'!J31",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J13",
            "formula": "=J12+J14",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "J19",
              "J21"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 9505928.347074343,
        "gross_profit": 4277667.756183455,
        "sga": 1387865.538672854,
        "standalone_da": 521823.5470283505,
        "operating_income": 2367978.67048225,
        "capital_expenditures": 285177.8504122303,
        "store_count": 1991,
        "cost_of_sales": 5228260.590890888
      },
      {
        "fiscal_year": 2031,
        "label": "FY2031E",
        "scope": "Australia",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J35",
            "formula": "=SUM(J33:J34)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J37",
            "formula": "=J35*J36",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J39",
            "formula": "=J35*J38",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J40",
            "formula": "='Capital'!J57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J41",
            "formula": "=J37-J39-J40",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J42",
            "formula": "=J35*'Assumptions'!J49",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "J30",
            "formula": "='Operating Model'!I30+J31",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "J35",
              "J37"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 1190540.6614122821,
        "gross_profit": 446452.74802960583,
        "sga": 309540.5719671934,
        "standalone_da": 99394.96133873344,
        "operating_income": 37517.214723679004,
        "capital_expenditures": 59527.03307061411,
        "store_count": 576,
        "cost_of_sales": 744087.9133826763
      },
      {
        "fiscal_year": 2032,
        "label": "FY2032E",
        "scope": "Canada",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K19",
            "formula": "=SUM(K17:K18)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K21",
            "formula": "=K19*'Assumptions'!K22",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K23",
            "formula": "=K19*'Assumptions'!K25",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K24",
            "formula": "='Capital'!K56-'Capital'!K57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K25",
            "formula": "=K21-K23-K24",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K26",
            "formula": "=K19*'Assumptions'!K31",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K13",
            "formula": "=K12+K14",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "K19",
              "K21"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 9991378.604473256,
        "gross_profit": 4496120.372012965,
        "sga": 1458741.2762530951,
        "standalone_da": 551627.1847466715,
        "operating_income": 2485751.911013199,
        "capital_expenditures": 299741.35813419765,
        "store_count": 2041,
        "cost_of_sales": 5495258.23246029
      },
      {
        "fiscal_year": 2032,
        "label": "FY2032E",
        "scope": "Australia",
        "classification": "analyst_forecast",
        "notes": "Retail operating income excludes Dollarcity equity earnings.",
        "provenance": {
          "revenue": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K35",
            "formula": "=SUM(K33:K34)",
            "classification": "analyst_forecast"
          },
          "gross_profit": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K37",
            "formula": "=K35*K36",
            "classification": "analyst_forecast"
          },
          "sga": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K39",
            "formula": "=K35*K38",
            "classification": "analyst_forecast"
          },
          "standalone_da": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K40",
            "formula": "='Capital'!K57",
            "classification": "analyst_forecast"
          },
          "operating_income": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K41",
            "formula": "=K37-K39-K40",
            "classification": "analyst_forecast"
          },
          "capital_expenditures": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K42",
            "formula": "=K35*'Assumptions'!K49",
            "classification": "analyst_forecast"
          },
          "store_count": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "cell": "K30",
            "formula": "='Operating Model'!J30+K31",
            "classification": "analyst_forecast"
          },
          "cost_of_sales": {
            "path": "model/Dollarama_Three_Statement_Model.xlsx",
            "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/model/Dollarama_Three_Statement_Model.xlsx",
            "workbook_sha256": "0dbce605e141d891bfb92759f58a264851b6f705436fb64c108835188c9393a7",
            "sheet": "Operating Model",
            "input_cells": [
              "K35",
              "K37"
            ],
            "formula": "segment revenue minus segment gross profit",
            "classification": "derived_from_cached_forecast"
          }
        },
        "revenue": 1308095.845425833,
        "gross_profit": 510157.3797160749,
        "sga": 327023.96135645825,
        "standalone_da": 97345.97377882437,
        "operating_income": 85787.44458079229,
        "capital_expenditures": 52323.83381703332,
        "store_count": 616,
        "cost_of_sales": 797938.4657097581
      }
    ]
  },
  "assumptions": {
    "periods": [
      "Q4 FY2027",
      "FY2028",
      "FY2029",
      "FY2030",
      "FY2031",
      "FY2032"
    ],
    "drivers": [
      {
        "id": "canada_stores",
        "label": "Canada net new stores",
        "unit": "stores",
        "values": [
          70,
          65,
          60,
          55,
          50,
          50
        ],
        "rationale": "FY2027 full-year guidance midpoint. Later years are analyst assumptions.",
        "guidance": "net_new_stores",
        "classification": "analyst_assumption",
        "workbook_row": 13,
        "first_period_basis": "FY2027 full-year input; remaining-quarter amount is derived after deducting actual YTD results",
        "guidance_source": {
          "source_id": "DOL_PR_Q3FY2027",
          "title": "Dollarama FY2027 third quarter results press release",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
          "printed_page": 4,
          "pdf_page": 4,
          "section": "Fiscal 2027 Outlook",
          "classification": "management_guidance",
          "status": "reported",
          "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
        },
        "display_periods": [
          "FY2027 full year",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "canada_sss",
        "label": "Canada comparable sales growth",
        "unit": "percent",
        "values": [
          0.0445,
          0.035,
          0.03,
          0.03,
          0.025,
          0.025
        ],
        "rationale": "FY2027 full-year guidance midpoint. Later growth moderates toward maturity.",
        "guidance": "comparable_sales_growth",
        "classification": "analyst_assumption",
        "workbook_row": 16,
        "first_period_basis": "FY2027 full-year input; remaining-quarter amount is derived after deducting actual YTD results",
        "guidance_source": {
          "source_id": "DOL_PR_Q3FY2027",
          "title": "Dollarama FY2027 third quarter results press release",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
          "printed_page": 4,
          "pdf_page": 4,
          "section": "Fiscal 2027 Outlook",
          "classification": "management_guidance",
          "status": "reported",
          "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
        },
        "display_periods": [
          "FY2027 full year",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "new_store_ramp",
        "label": "Opening-period sales fraction for new stores",
        "unit": "percent",
        "values": [
          0.5,
          0.5,
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "rationale": "Analyst timing assumption: half the opening year or quarter, at mature productivity.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 19,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "canada_gm",
        "label": "Canada gross margin",
        "unit": "percent",
        "values": [
          0.455,
          0.455,
          0.454,
          0.452,
          0.45,
          0.45
        ],
        "rationale": "FY2027 full-year guidance midpoint. Later margins assume mild cost pressure.",
        "guidance": "gross_margin",
        "classification": "analyst_assumption",
        "workbook_row": 22,
        "first_period_basis": "FY2027 full-year input; remaining-quarter amount is derived after deducting actual YTD results",
        "guidance_source": {
          "source_id": "DOL_PR_Q3FY2027",
          "title": "Dollarama FY2027 third quarter results press release",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
          "printed_page": 4,
          "pdf_page": 4,
          "section": "Fiscal 2027 Outlook",
          "classification": "management_guidance",
          "status": "reported",
          "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
        },
        "display_periods": [
          "FY2027 full year",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "canada_sga",
        "label": "Canada SG&A / sales",
        "unit": "percent",
        "values": [
          0.1435,
          0.144,
          0.144,
          0.145,
          0.146,
          0.146
        ],
        "rationale": "FY2027 full-year guidance midpoint. Later operating-cost ratios are estimates.",
        "guidance": "sga_percent",
        "classification": "analyst_assumption",
        "workbook_row": 25,
        "first_period_basis": "FY2027 full-year input; remaining-quarter amount is derived after deducting actual YTD results",
        "guidance_source": {
          "source_id": "DOL_PR_Q3FY2027",
          "title": "Dollarama FY2027 third quarter results press release",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
          "printed_page": 4,
          "pdf_page": 4,
          "section": "Fiscal 2027 Outlook",
          "classification": "management_guidance",
          "status": "reported",
          "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
        },
        "display_periods": [
          "FY2027 full year",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "canada_capex",
        "label": "Canada FY2027 full-year cash capex",
        "unit": "CAD_thousands",
        "values": [
          395000,
          0,
          0,
          0,
          0,
          0
        ],
        "rationale": "FY2027 guidance midpoint, less actual YTD capex to obtain the remaining quarter.",
        "guidance": "capital_expenditures",
        "classification": "analyst_assumption",
        "workbook_row": 28,
        "first_period_basis": "FY2027 full-year input; remaining-quarter amount is derived after deducting actual YTD results",
        "guidance_source": {
          "source_id": "DOL_PR_Q3FY2027",
          "title": "Dollarama FY2027 third quarter results press release",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
          "printed_page": 4,
          "pdf_page": 4,
          "section": "Fiscal 2027 Outlook",
          "classification": "management_guidance",
          "status": "reported",
          "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
        },
        "display_periods": [
          "FY2027 full year",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "canada_capex_pct",
        "label": "Canada later-year capex / sales",
        "unit": "percent",
        "values": [
          0.04,
          0.04,
          0.035,
          0.032,
          0.03,
          0.03
        ],
        "rationale": "Analyst estimate after the current logistics investment cycle. FY2027 uses guidance.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 31,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_q4_season",
        "label": "Australia Q4 premium to YTD quarterly average",
        "unit": "percent",
        "values": [
          0.15,
          0.15,
          0.15,
          0.15,
          0.15,
          0.15
        ],
        "rationale": "Analyst seasonality assumption. Used only for the FY2027 remaining quarter.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 34,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_stores",
        "label": "Australia net new stores",
        "unit": "stores",
        "values": [
          5,
          35,
          40,
          40,
          40,
          40
        ],
        "rationale": "Analyst expansion assumptions. Q4 value is the remaining-quarter opening count.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 37,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_sss",
        "label": "Australia comparable sales assumption",
        "unit": "percent",
        "values": [
          0.02,
          0.03,
          0.03,
          0.03,
          0.025,
          0.025
        ],
        "rationale": "Analyst assumption. Company comparable-sales guidance is not supplied for Australia.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 40,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_gm",
        "label": "Australia gross margin",
        "unit": "percent",
        "values": [
          0.32,
          0.33,
          0.345,
          0.36,
          0.375,
          0.39
        ],
        "rationale": "Analyst transformation assumptions. Q4 margin starts near the latest YTD margin.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 43,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_sga",
        "label": "Australia SG&A / sales",
        "unit": "percent",
        "values": [
          0.3,
          0.29,
          0.28,
          0.27,
          0.26,
          0.25
        ],
        "rationale": "Analyst transformation assumptions. Not company guidance.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 46,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_capex_pct",
        "label": "Australia capex / sales",
        "unit": "percent",
        "values": [
          0.1,
          0.1,
          0.08,
          0.06,
          0.05,
          0.04
        ],
        "rationale": "Analyst estimate: elevated refurbishment spending tapers over the forecast.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 49,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_da_share",
        "label": "Australia share of standalone D&A",
        "unit": "percent",
        "values": [
          0.2,
          0.19,
          0.18,
          0.17,
          0.16,
          0.15
        ],
        "rationale": "Analyst allocation anchored near the latest YTD share. It declines as sales scale.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 52,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "associate_growth",
        "label": "Dollarcity equity-income growth",
        "unit": "percent",
        "values": [
          0.1,
          0.12,
          0.11,
          0.1,
          0.09,
          0.08
        ],
        "rationale": "Q4 premium to average YTD quarterly equity income, then annual analyst growth.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 55,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "associate_payout",
        "label": "Dollarcity distribution / equity income",
        "unit": "percent",
        "values": [
          0,
          0.5,
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "rationale": "Q4 assumes no further distribution. Later payouts are analyst assumptions.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 58,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "associate_contribution",
        "label": "Dollarcity cash capital contribution",
        "unit": "CAD_thousands",
        "values": [
          0,
          50000,
          40000,
          30000,
          20000,
          20000
        ],
        "rationale": "Analyst investment assumptions. Q4 assumes no additional call after actual YTD funding.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 61,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "ppe_da_rate",
        "label": "PP&E depreciation rate",
        "unit": "percent",
        "values": [
          0.09,
          0.09,
          0.09,
          0.09,
          0.09,
          0.09
        ],
        "rationale": "Aggregate half-period capex convention, anchored to FY2026 depreciation.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 64,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "int_da_rate",
        "label": "Intangible amortization rate",
        "unit": "percent",
        "values": [
          0.14,
          0.14,
          0.14,
          0.14,
          0.14,
          0.14
        ],
        "rationale": "Aggregate half-period additions convention. Not an asset-by-asset useful-life schedule.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 67,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "rou_da_rate",
        "label": "ROU depreciation rate",
        "unit": "percent",
        "values": [
          0.14,
          0.14,
          0.14,
          0.14,
          0.14,
          0.14
        ],
        "rationale": "Analyst annual rate applied to opening ROU assets plus half-period additions.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 70,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "intang_capex_share",
        "label": "Intangible share of retail capex",
        "unit": "percent",
        "values": [
          0.09,
          0.09,
          0.09,
          0.09,
          0.09,
          0.09
        ],
        "rationale": "Analyst split near the FY2026 cash-capex mix. Remaining capex is PP&E.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 73,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "lease_add_pct",
        "label": "New lease assets and liabilities / sales",
        "unit": "percent",
        "values": [
          0.052,
          0.052,
          0.052,
          0.052,
          0.052,
          0.052
        ],
        "rationale": "Analyst assumption near FY2026 additions. ROU and liability additions are equal.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 76,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "lease_payment_rate",
        "label": "Annual lease cash payment rate",
        "unit": "percent",
        "values": [
          0.16,
          0.16,
          0.16,
          0.16,
          0.16,
          0.16
        ],
        "rationale": "Opening lease liability plus half-period additions. Includes lease interest.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 79,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "lease_interest",
        "label": "Annual lease interest rate",
        "unit": "percent",
        "values": [
          0.04,
          0.04,
          0.04,
          0.04,
          0.04,
          0.04
        ],
        "rationale": "Analyst estimate near FY2026 lease interest divided by opening lease debt.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 82,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "cogs_da_share",
        "label": "Share of total D&A in cost of sales",
        "unit": "percent",
        "values": [
          0.068,
          0.068,
          0.068,
          0.068,
          0.068,
          0.068
        ],
        "rationale": "Analyst allocation near latest YTD 27,853 / 408,821. Remaining D&A is standalone.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 85,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "debt_rate",
        "label": "Borrowing cash interest rate",
        "unit": "percent",
        "values": [
          0.045,
          0.045,
          0.045,
          0.045,
          0.045,
          0.045
        ],
        "rationale": "Analyst interest assumption. Borrowings are held at the latest carrying value.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 88,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "cash_yield",
        "label": "Cash interest yield",
        "unit": "percent",
        "values": [
          0.02,
          0.02,
          0.02,
          0.02,
          0.02,
          0.02
        ],
        "rationale": "Analyst assumption on opening cash only, avoiding a cash-interest circularity.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 91,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_fin_share",
        "label": "Australia share of financing cost",
        "unit": "percent",
        "values": [
          0.1,
          0.1,
          0.1,
          0.1,
          0.1,
          0.1
        ],
        "rationale": "Analyst allocation for tax calculation. No legal-entity tax model is implied.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 94,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "can_tax",
        "label": "Canada marginal tax rate",
        "unit": "percent",
        "values": [
          0.265,
          0.265,
          0.265,
          0.265,
          0.265,
          0.265
        ],
        "rationale": "FY2026 statutory rate. Holding the rate unchanged is an analyst assumption.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 97,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "reference_source": {
          "source_id": "DOL_FS_FY2026",
          "title": "Dollarama FY2026 audited consolidated financial statements",
          "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
          "printed_page": 38,
          "pdf_page": 45,
          "section": "Note 16 Income taxes",
          "classification": "historical",
          "status": "reported_verified",
          "notes": ""
        },
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "aus_tax",
        "label": "Australia marginal tax rate",
        "unit": "percent",
        "values": [
          0.3,
          0.3,
          0.3,
          0.3,
          0.3,
          0.3
        ],
        "rationale": "ATO standard company rate. No new tax benefit or tax-loss utilization is assumed.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 100,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "reference_source": {
          "source_id": "ATO_COMPANY_TAX",
          "url": "https://www.ato.gov.au/tax-rates-and-codes/company-tax-rates/tax-rates-2025-26",
          "section": "Company tax rate table",
          "notes": "Holding the published standard rate constant is an analyst assumption."
        },
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "ar_days",
        "label": "Receivable days",
        "unit": "days",
        "values": [
          2.45,
          2.45,
          2.45,
          2.45,
          2.45,
          2.45
        ],
        "rationale": "Analyst calibration to latest balance / annualized YTD sales.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 103,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "inventory_days",
        "label": "Inventory days",
        "unit": "days",
        "values": [
          97.2,
          97.2,
          97.2,
          97.2,
          97.2,
          97.2
        ],
        "rationale": "Analyst calibration to latest balance / annualized YTD cost of sales.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 106,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "prepaid_pct",
        "label": "Current prepaid expenses / annual sales",
        "unit": "percent",
        "values": [
          0.003,
          0.003,
          0.003,
          0.003,
          0.003,
          0.003
        ],
        "rationale": "Analyst assumption using the latest current-only prepaid presentation.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 109,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "ap_days",
        "label": "Payable and accrual days",
        "unit": "days",
        "values": [
          47.4,
          47.4,
          47.4,
          47.4,
          47.4,
          47.4
        ],
        "rationale": "Analyst calibration to latest payables / annualized YTD cost of sales.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 112,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "tax_pay_pct",
        "label": "Closing taxes payable / annual tax expense",
        "unit": "percent",
        "values": [
          0.14,
          0.14,
          0.14,
          0.14,
          0.14,
          0.14
        ],
        "rationale": "Analyst payment-timing assumption near the FY2026 closing ratio.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 115,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "sbc_pct",
        "label": "Share-based compensation / sales",
        "unit": "percent",
        "values": [
          0.0022,
          0.0022,
          0.0022,
          0.0022,
          0.0022,
          0.0022
        ],
        "rationale": "Analyst ratio near FY2026. Added to contributed surplus; no cash settlement after Q3.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 118,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "quarter_dps",
        "label": "Declared quarterly dividend per share",
        "unit": "CAD_per_share",
        "values": [
          0.12,
          0.12,
          0.12,
          0.12,
          0.12,
          0.12
        ],
        "rationale": "Latest declared quarterly dividend. The stub assumes the same per-share amount.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 121,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "dividend_growth",
        "label": "Annual dividend growth",
        "unit": "percent",
        "values": [
          0.1,
          0.1,
          0.1,
          0.1,
          0.1,
          0.1
        ],
        "rationale": "Analyst assumption from the FY2027 annualized dividend. Share count stays constant.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 124,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "current_debt_share",
        "label": "Current portion of total borrowings",
        "unit": "percent",
        "values": [
          0.108,
          0.108,
          0.108,
          0.108,
          0.108,
          0.108
        ],
        "rationale": "Presentation assumption near the latest split. Maturities are assumed refinanced.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 127,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      },
      {
        "id": "current_lease_share",
        "label": "Current portion of lease liabilities",
        "unit": "percent",
        "values": [
          0.136,
          0.136,
          0.136,
          0.136,
          0.136,
          0.136
        ],
        "rationale": "Presentation assumption near the latest lease-liability split.",
        "guidance": null,
        "classification": "analyst_assumption",
        "workbook_row": 130,
        "first_period_basis": "Read the driver rationale: Q4-only inputs and annual rates use different timing conventions.",
        "guidance_source": null,
        "display_periods": [
          "Q4 FY2027",
          "FY2028",
          "FY2029",
          "FY2030",
          "FY2031",
          "FY2032"
        ]
      }
    ],
    "fixed_policy_assumptions": [
      "No additional buybacks, issuance, cash PSU settlement or acquisition after Q3",
      "Borrowing principal refinanced and held constant",
      "No FX or derivative gains forecast",
      "Goodwill, derivatives, deferred taxes and other non-operating balances held constant",
      "Australia losses receive no new tax benefit; tax-loss utilization excluded"
    ],
    "provenance": {
      "path": "data/processed/forecast_assumptions.json",
      "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json"
    },
    "percent_storage": "Decimal fractions: 0.0445 means 4.45%."
  },
  "guidance": [
    {
      "fiscal_year": 2027,
      "period_end": "2027-01-31",
      "as_of_date": "2026-12-10",
      "scope": "Canada",
      "metric": "net_new_stores",
      "lower": 65,
      "upper": 75,
      "unit": "stores",
      "classification": "management_guidance",
      "source_id": "DOL_PR_Q3FY2027",
      "source_url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
      "printed_page": 4,
      "pdf_page": 4,
      "source_section": "Fiscal 2027 Outlook",
      "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
    },
    {
      "fiscal_year": 2027,
      "period_end": "2027-01-31",
      "as_of_date": "2026-12-10",
      "scope": "Canada",
      "metric": "comparable_sales_growth",
      "lower": 4.2,
      "upper": 4.7,
      "unit": "percent",
      "classification": "management_guidance",
      "source_id": "DOL_PR_Q3FY2027",
      "source_url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
      "printed_page": 4,
      "pdf_page": 4,
      "source_section": "Fiscal 2027 Outlook",
      "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
    },
    {
      "fiscal_year": 2027,
      "period_end": "2027-01-31",
      "as_of_date": "2026-12-10",
      "scope": "Canada",
      "metric": "gross_margin",
      "lower": 45.3,
      "upper": 45.7,
      "unit": "percent",
      "classification": "management_guidance",
      "source_id": "DOL_PR_Q3FY2027",
      "source_url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
      "printed_page": 4,
      "pdf_page": 4,
      "source_section": "Fiscal 2027 Outlook",
      "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
    },
    {
      "fiscal_year": 2027,
      "period_end": "2027-01-31",
      "as_of_date": "2026-12-10",
      "scope": "Canada",
      "metric": "sga_percent",
      "lower": 14.1,
      "upper": 14.6,
      "unit": "percent",
      "classification": "management_guidance",
      "source_id": "DOL_PR_Q3FY2027",
      "source_url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
      "printed_page": 4,
      "pdf_page": 4,
      "source_section": "Fiscal 2027 Outlook",
      "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
    },
    {
      "fiscal_year": 2027,
      "period_end": "2027-01-31",
      "as_of_date": "2026-12-10",
      "scope": "Canada",
      "metric": "capital_expenditures",
      "lower": 370000,
      "upper": 420000,
      "unit": "CAD_thousands",
      "classification": "management_guidance",
      "source_id": "DOL_PR_Q3FY2027",
      "source_url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
      "printed_page": 4,
      "pdf_page": 4,
      "source_section": "Fiscal 2027 Outlook",
      "notes": "Net new stores and SG&A retain previous ranges explicitly shown as No change. Capex converted from CAD millions to CAD thousands."
    },
    {
      "fiscal_year": 2027,
      "period_end": "2027-01-31",
      "as_of_date": "2026-12-10",
      "scope": "Australia",
      "metric": "net_income_outlook",
      "value_text": "Net loss expected",
      "classification": "management_guidance",
      "source_id": "DOL_PR_Q3FY2027",
      "source_url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
      "printed_page": 4,
      "pdf_page": 4,
      "source_section": "Fiscal 2027 Outlook"
    }
  ],
  "checks": {
    "historical": {
      "label": "Historical statements",
      "passed": true,
      "check_count": 119,
      "passed_count": 119,
      "input_test_count": 0,
      "input_tests_passed": 0,
      "provenance_error_count": 0,
      "provenance": {
        "path": "reports/historical_statement_checks.json",
        "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/historical_statement_checks.json"
      }
    },
    "interim": {
      "label": "Interim statements",
      "passed": true,
      "check_count": 36,
      "passed_count": 36,
      "input_test_count": 0,
      "input_tests_passed": 0,
      "provenance_error_count": 0,
      "provenance": {
        "path": "reports/interim_statement_checks.json",
        "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/interim_statement_checks.json"
      }
    },
    "operating": {
      "label": "Operating inputs",
      "passed": true,
      "check_count": 101,
      "passed_count": 101,
      "input_test_count": 0,
      "input_tests_passed": 0,
      "provenance_error_count": 0,
      "provenance": {
        "path": "reports/operating_input_checks.json",
        "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/operating_input_checks.json"
      }
    },
    "model": {
      "label": "Forecast model",
      "passed": true,
      "check_count": 125,
      "passed_count": 125,
      "input_test_count": 5,
      "input_tests_passed": 5,
      "provenance_error_count": 0,
      "provenance": {
        "path": "reports/model_checks.json",
        "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/model_checks.json"
      }
    },
    "counts": {
      "arithmetic_checks": 381,
      "arithmetic_checks_passed": 381,
      "input_tests": 5,
      "input_tests_passed": 5,
      "historical_statement_observations": 489,
      "interim_statement_observations": 122,
      "annual_operating_observations": 112,
      "interim_operating_observations": 84,
      "registered_sources": 16
    },
    "nativeExcel": {
      "opening": {
        "tested": true,
        "checked_on": "2026-12-21",
        "application": "Microsoft Excel for Mac",
        "result": "Delivered XLSX opened on Cover without a repair or error prompt, then closed without saving.",
        "scope": "Opening compatibility only. Native Excel formula mutation and recalculation were not tested."
      },
      "recalculation": "Not tested. Saved XLSX reopened and recalculated with Artifact Tool."
    }
  },
  "verifiedScenario": {
    "baselineSales": 8838152.148563307,
    "changedSales": 8915202.343054177,
    "baselineCash": 1493926.6514698765,
    "changedCash": 1502819.007806555,
    "actualsUnchanged": true,
    "passed": true,
    "input": "Assumptions!G17",
    "change": "Increase comparable sales by 1 percentage point",
    "fiscal_year": 2028,
    "baseSss": 0.035,
    "testSss": 0.045,
    "classification": "saved_verified_model_input_test",
    "sourcePath": "reports/model_checks.json",
    "sourceURL": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/reports/model_checks.json",
    "baseSssSource": {
      "path": "data/processed/forecast_assumptions.json",
      "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json",
      "driver_id": "canada_sss",
      "value_index": 1,
      "period": "FY2028"
    },
    "note": "Two saved model results for one tested FY2028 input change; this export does not run arbitrary browser-side model scenarios."
  },
  "sources": [
    {
      "source_id": "DOL_MDA_FY2022",
      "title": "Dollarama Fiscal 2022 MD&A",
      "issuer": "Dollarama Inc.",
      "period_end": "2022-01-30",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2021/06/Q4FY22-DOL_MDA-EN-FINAL.pdf",
      "pdf_pages": 40,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2022-03-30",
      "document_type": "annual_mda"
    },
    {
      "source_id": "DOL_FS_FY2022",
      "title": "Dollarama FY2022 audited consolidated financial statements",
      "issuer": "Dollarama Inc.",
      "period_end": "2022-01-30",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2021/06/Q4FY22-DOL_FS-ENG-FINAL-FINAL.pdf",
      "pdf_pages": 54,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2022-03-30",
      "document_type": "annual_financial_statements"
    },
    {
      "source_id": "DOL_MDA_FY2023",
      "title": "Dollarama Fiscal 2023 MD&A",
      "issuer": "Dollarama Inc.",
      "period_end": "2023-01-29",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2022/06/DOL-Q4FY23-MDA-EN-SEDAR.pdf",
      "pdf_pages": 40,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2023-03-29",
      "document_type": "annual_mda"
    },
    {
      "source_id": "DOL_FS_FY2023",
      "title": "Dollarama FY2023 audited consolidated financial statements",
      "issuer": "Dollarama Inc.",
      "period_end": "2023-01-29",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2022/06/DOL-FY2023-FS-EN.pdf",
      "pdf_pages": 52,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2023-03-29",
      "document_type": "annual_financial_statements"
    },
    {
      "source_id": "DOL_MDA_FY2024",
      "title": "Dollarama Fiscal 2024 MD&A",
      "issuer": "Dollarama Inc.",
      "period_end": "2024-01-28",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-MDA-ENG_FINAL.pdf",
      "pdf_pages": 39,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2024-04-04",
      "document_type": "annual_mda"
    },
    {
      "source_id": "DOL_FS_FY2024",
      "title": "Dollarama FY2024 audited consolidated financial statements",
      "issuer": "Dollarama Inc.",
      "period_end": "2024-01-28",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/04/Q4FY24-DOL-FS-EN-website.pdf",
      "pdf_pages": 53,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2024-04-04",
      "document_type": "annual_financial_statements"
    },
    {
      "source_id": "DOL_MDA_FY2025",
      "title": "Dollarama Fiscal 2025 MD&A",
      "issuer": "Dollarama Inc.",
      "period_end": "2025-02-02",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/06/Q4FY25-DOL-MDA-ENG.pdf",
      "pdf_pages": 40,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2025-04-03",
      "document_type": "annual_mda"
    },
    {
      "source_id": "DOL_FS_FY2025",
      "title": "Dollarama FY2025 audited consolidated financial statements",
      "issuer": "Dollarama Inc.",
      "period_end": "2025-02-02",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2024/06/Q4FY25-DOL-FS-EN.pdf",
      "pdf_pages": 54,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2025-04-03",
      "document_type": "annual_financial_statements"
    },
    {
      "source_id": "DOL_MDA_FY2026",
      "title": "Dollarama Fiscal 2026 MD&A",
      "issuer": "Dollarama Inc.",
      "period_end": "2026-02-01",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-MDA-EN-web.pdf",
      "pdf_pages": 43,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2026-03-24",
      "document_type": "annual_mda"
    },
    {
      "source_id": "DOL_FS_FY2026",
      "title": "Dollarama FY2026 audited consolidated financial statements",
      "issuer": "Dollarama Inc.",
      "period_end": "2026-02-01",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf",
      "pdf_pages": 62,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2026-03-24",
      "document_type": "annual_financial_statements"
    },
    {
      "source_id": "DOL_MDA_Q3FY2027",
      "title": "Dollarama Q3 FY2027 MD&A",
      "issuer": "Dollarama Inc.",
      "period_end": "2026-11-01",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-MDA-ENG.pdf",
      "pdf_pages": 30,
      "accessed_date": "2026-12-21",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed",
      "published_date": "2026-12-10",
      "document_type": "interim_mda"
    },
    {
      "source_id": "DOL_AIF_FY2026",
      "title": "Dollarama FY2026 Annual Information Form",
      "issuer": "Dollarama Inc.",
      "period_end": "2026-02-01",
      "published_date": "2026-04-21",
      "accessed_date": "2026-12-21",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/04/2026-Annual-Information-Form-EN.pdf",
      "document_type": "annual_information_form",
      "source_type": "issuer_primary",
      "verification": "relevant_document_pages_reviewed"
    },
    {
      "source_id": "BOC_BOND_YIELDS",
      "title": "Selected bond yields",
      "issuer": "Bank of Canada",
      "period_end": null,
      "published_date": null,
      "accessed_date": "2026-12-21",
      "url": "https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/",
      "document_type": "data_index",
      "source_type": "official_statistics",
      "verification": "source_page_reviewed_no_numerical_input_selected"
    },
    {
      "source_id": "DOL_PR_Q3FY2027",
      "title": "Dollarama FY2027 third quarter results press release",
      "issuer": "Dollarama Inc.",
      "period_end": "2026-11-01",
      "published_date": "2026-12-10",
      "accessed_date": "2026-12-21",
      "url": "https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-PR-ENG.pdf",
      "document_type": "interim_earnings_release",
      "source_type": "issuer_primary",
      "pdf_pages": 13,
      "verification": "relevant_document_pages_reviewed"
    },
    {
      "source_id": "DOL_FS_Q3FY2027",
      "title": "Dollarama FY2027 Q3 condensed interim consolidated financial statements",
      "issuer": "Dollarama Inc.",
      "period_end": "2026-11-01",
      "published_date": "2026-12-10",
      "accessed_date": "2026-12-21",
      "url": "https://www-prd.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-FS-ENG.pdf",
      "document_type": "interim_financial_statements",
      "source_type": "issuer_primary",
      "pdf_pages": 25,
      "verification": "relevant_document_pages_reviewed"
    },
    {
      "source_id": "ATO_COMPANY_TAX",
      "title": "Tax rates 2025–26 — Companies",
      "issuer": "Australian Taxation Office",
      "period_end": "2026-06-30",
      "published_date": "2026-06-24",
      "accessed_date": "2026-12-21",
      "url": "https://www.ato.gov.au/tax-rates-and-codes/company-tax-rates/tax-rates-2025-26",
      "document_type": "statutory_tax_rate",
      "source_type": "official_statistics",
      "verification": "official_search_extract_rate_table_reviewed"
    }
  ],
  "qualityNotes": [
    {
      "title": "FY2025 cash capex",
      "text": "The 3,419 difference is entirely offset between investing and financing classifications. Moving financing-arrangement principal from investing to financing is an analyst inference supported by the amounts, not an issuer narrative confirmation. Use latest comparative for a consistent cash-capex definition; preserve original observation.",
      "provenance": {
        "path": "data/processed/operating_inputs.json",
        "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/operating_inputs.json"
      },
      "source_ids": [
        "DOL_FS_FY2025",
        "DOL_FS_FY2026"
      ]
    },
    {
      "title": "Annual and interim classifications",
      "text": "No explicit comparative-reclassification narrative found. Changes reconcile as presentation transfers with unchanged totals; call this an observed arithmetic bridge, not a formally announced restatement.",
      "provenance": {
        "path": "data/processed/operating_inputs.json",
        "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/operating_inputs.json"
      },
      "source_ids": [
        "DOL_FS_FY2026",
        "DOL_FS_Q3FY2027"
      ]
    },
    {
      "title": "Period and business scope",
      "text": "FY2025 has 53 weeks. FY2026 consolidated results include a partial year of Australia. Canadian store and comparable-sales data cover Canada, while consolidated sales also include Australia. Dollarcity sales are equity accounted, not consolidated line by line.",
      "source_ids": [
        "DOL_FS_FY2026",
        "DOL_MDA_FY2026"
      ]
    },
    {
      "title": "Cash accumulation",
      "text": "The forecast assumes no further buybacks or share issuance after Q3, holds borrowing principal constant and leaves excess cash on the balance sheet.",
      "provenance": {
        "path": "data/processed/forecast_assumptions.json",
        "url": "https://github.com/321NERIN/dollarama-equity-valuation/blob/main/data/processed/forecast_assumptions.json"
      }
    }
  ]
};

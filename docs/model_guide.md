# Three-statement model

The workbook opens with a Cover, followed by Summary and editable Assumptions. Operating Model separates Canada and Australia. Capital, Working Capital and the three forecast statements show the calculation trail. Actuals IS, BS and CF retain reported history. Source Data contains observation-level citations. Source Register links the documents. Checks contains live reconciliation differences.

## Periods and sources

The historical ledger contains FY2022–FY2026. The forecast starts from the November 1, 2026 balance sheet and 39-week actual results. It estimates the remaining quarter to January 31, 2027, then five complete fiscal years through FY2032. FY2027 annual flows combine actual YTD and the quarter estimate. Its closing balance sheet uses the final-quarter close.

Annual financial statements are audited. The latest interim financial statements are unaudited. Source IDs, exact URLs, units and printed/PDF pages accompany the observations. Forecasts and normalization calculations are distinct from reported amounts.

The issuer's nearest-Sunday calendar produces 53 weeks in FY2030. Daily store productivity adjusts revenue for the extra week and the return to 52 weeks in FY2031. Capital and financing rates use a disclosed 52-week year, with the quarter prorated and the 53-week period extended.

## Revenue and operating assumptions

Canadian FY2027 net openings, comparable sales, gross margin, SG&A and capex use the latest published guidance midpoints. Annual targets deduct actual YTD to obtain the remaining quarter. A check rejects a negative remaining sales, opening or capex requirement.

Store productivity divides annual sales by opening stores plus a partial-period contribution from new stores. An assumed half-year opening pattern normalizes FY2026 Canadian productivity. Prior openings then receive a full period of sales. New openings use the editable opening-period fraction. This is an aggregate model, not a store-by-store cohort forecast.

Australia's remaining-quarter sales start from average YTD quarterly revenue, with separate comparable-sales, seasonality and opening assumptions. FY2028 onward uses a full-year base. Margin improvement, store openings and refurbishment capex are analyst assumptions. They are not company guidance. Australian D&A receives an explicit share of consolidated standalone D&A.

## Statement links

PP&E, intangible assets and ROU assets roll forward from opening balances, additions and depreciation. Total D&A includes the portion in cost of sales. The income statement deducts only the separate standalone D&A line after gross profit.

Lease liabilities add new leases and interest, then deduct the full lease cash payment. That payment already includes interest. Fixed leases remain on the IFRS balance sheet at this stage. A later valuation needs the separate rent-normalization bridge described in the design document.

Receivables, inventory, current prepayments and payables use the displayed days or sales ratios. Tax payment timing is separate. Cash comes from the cash-flow statement. Retained earnings roll with net income and declared dividends. Share-based compensation adds to contributed surplus. No cash or equity balancing plug is used.

Dollarcity earnings increase the investment balance. Cash contributions increase it and cash distributions reduce it. Equity-accounted earnings are removed from operating cash flow. Its revenue is not consolidated into retail sales.

## Capital policy and tax limitations

The remaining quarter and later years assume no additional buybacks, share issuance, cash performance-unit settlements or acquisitions. Known YTD transactions remain in actuals. Dividends grow from the latest declared quarterly amount while shares stay constant. Unallocated cash accumulates, rather than being swept into an assumed buyback price.

Borrowing principal is held constant through refinancing. Current/non-current splits are presentation assumptions, not a contractual maturity or liquidity forecast. Interest uses opening balances and avoids a cash-interest cycle.

Canadian and Australian taxable earnings use an estimated allocation of financing costs. Rates are held unchanged. Australian losses receive no new tax benefit, and tax-loss utilization is excluded. This is not a legal-entity tax model. Goodwill, derivatives, deferred taxes and other non-operating balances remain constant after the latest actual period. No FX or derivative gains are forecast.

## Historical classification bridges

FY2025 cash capex uses the later audited comparative. The original value and the equal offset in financing cash flow remain documented. FY2026 original audited balance-sheet presentation is preserved; the latest quarter's own presentation anchors the forecast.

The quarterly report does not disclose complete PP&E or intangible rollforwards. Other historical book changes are calculated from reported opening/closing balances, cash additions and D&A, labeled as unallocated reconciliations and shown separately. They are not projected as recurring adjustments. The forecast begins at the observed quarter-end balances.

## Verification and use

Run the two preparation scripts to validate original records and rebuild the structured inputs. Their reports independently test statement totals and cross-statement ties. Workbook Checks tests forecast balance sheets, cash flow, leases, fixed assets, equity investments, retained earnings, dividends and calendar timing.

The workbook builder reopens its saved XLSX, changes an operating input, verifies cash and earnings responses, checks that actuals remain unchanged, tests a later-year input and distinguishes missing inputs from a valid zero. These edits occur on a disposable in-memory copy. The published file keeps the starting assumptions.

DCF, WACC, peer multiples, bull/bear cases and a target price are not included in this checkpoint.

# Model design

The three-statement forecast is implemented in the Excel workbook. Its selected assumptions and limitations are documented in [the model guide](model_guide.md). The valuation conventions below remain the design for the next stage.

## Reporting and timing

Keep the historical statements on their reported IFRS basis. Use separate schedules for normalized valuation metrics. Consolidate Canada and Australia; model Dollarcity equity interests separately. Preserve reported fiscal weeks and show any calendar adjustment explicitly. Use CAD thousands in the financial ledger, with a clearly labeled conversion to CAD millions for valuation exhibits.

The information cutoff falls within FY2027. The DCF should discount the remaining FY2027 cash flows and five subsequent full fiscal years with explicit timing. Do not treat a year that has partly elapsed as wholly prospective. Do not substitute book debt or EPS weighted-average shares for valuation-date capital structure without justification.

## Retail revenue and reinvestment

Build revenue using existing stores, comparable-store sales and the contribution of new stores. Opening dates, closure rates and new-store ramp-up are assumptions. Year-end store count multiplied by annual average store revenue is a diagnostic, not an exact revenue identity. Keep Canada and Australia separate because their maturity, margins and acquisition coverage differ.

Forecast non-cash working capital from operating components. Separate maintenance, new-store, logistics and transformation capex where disclosure permits. Acquisition consideration, equity investments and lease liabilities are separate schedules rather than ordinary operating capex.

## Dollarcity and the equity bridge

For a sum-of-the-parts approach, exclude equity-accounted earnings from the retail operating DCF and add the separately valued Dollarcity equity interests once. Remove both equity-accounted earnings and unrealized Dollarcity derivative gains from normalized retail EBITDA and cash flow. Reported EBITDA includes these derivative gains, although they appear below operating income in the income statement. Do not subtract them twice when starting from EBIT. Do not then add the investment's book carrying value. Assess derivatives and ownership rights separately before including any value. [FY2027 Q3 MD&A, equity-accounted investments and non-GAAP reconciliations](https://www.dollarama.com/en-CA/corp/wp-content/uploads/2026/12/Q3FY27-DOL-MDA-ENG.pdf).

## Leases and FCFF

Use one lease convention across cash flow, net debt and peer multiples. The proposed base convention treats fixed leases as operating rent for valuation while retaining the reported IFRS statements. Derive rent-normalized operating earnings by adding back right-of-use depreciation and subtracting fixed lease cash payments; reconcile cash payments to the lease note. Add back only non-ROU D&A in FCFF and exclude lease liabilities from the corresponding net-debt bridge. Variable or short-term rent already expensed is not subtracted again.

The lease cash-payment line includes lease interest. Total D&A includes amounts in cost of sales as well as the standalone D&A expense line. Reconcile both before using them. This cash-rent approximation needs a disclosed lease-renewal forecast and tax reconciliation. [FY2026 statements, notes 8 and 20](https://www.dollarama.com/en-CA/corp/wp-content/uploads/2025/06/Q4FY26-DOL-FS-EN-web.pdf).

## WACC and terminal value

Use a dated Government of Canada ten-year benchmark yield for the CAD risk-free input. Archive the price/return sample, benchmark, frequency, regression dates, adjustments and beta calculation. Source the equity risk premium; explain any country exposure adjustment. Use current financing evidence for the marginal cost of debt. [Bank of Canada selected bond yields](https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/).

Perpetual growth must be supported by mature business reinvestment, not simply applied to an unusually high terminal cash flow. The exit-multiple cross-check must use the same lease and operating-perimeter conventions. WACC/growth and gross-margin/comparable-sales sensitivities must rerun the model, including taxes, working capital and reinvestment.

## Workbook design

Planned tabs: Cover, Sources, Historical IS, Historical BS, Historical CF, Assumptions, Canada, Australia, Dollarcity, Debt, Leases, Fixed Assets, Working Capital, Taxes, Forecast Statements, WACC, DCF, Comps, Sensitivities, Scenarios and Checks. Every historical hardcode links to its source record. Calculations use formulas; forecast assumptions are visually distinct and include an explanation.

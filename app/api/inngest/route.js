import { inngest } from "@/app/lib/inngest/client";
import { checkBudgetAlerts, generateMonthlyReports, processRecurringTransaction, triggerRecurringTransactions} from "@/app/lib/inngest/functions";
import { serve } from   "inngest/next"; //seve handler

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [checkBudgetAlerts, triggerRecurringTransactions, processRecurringTransaction, generateMonthlyReports],
});
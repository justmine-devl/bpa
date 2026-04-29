"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Wallet, Plus, Sparkles, TrendingUp, TrendingDown, PieChart } from "lucide-react";
import { useFinance } from "@/hooks/useFinance";
import { useToast } from "@/hooks/use-toast";
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import { motion, AnimatePresence } from "framer-motion";

const COLORS = ["#4f46e5", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#ef4444", "#6366f1"];

export default function FinanceManager() {
  const { transactions, isLoading, addTransaction, parseTransaction } = useFinance();
  const { toast } = useToast();
  const [inputText, setInputText] = useState("");
  const [isParsing, setIsParsing] = useState(false);

  const handleQuickAdd = async () => {
    if (!inputText) return;
    setIsParsing(true);
    try {
      const parsed = await parseTransaction(inputText);
      await addTransaction(parsed);
      setInputText("");
      toast.success(`Added ${parsed.category}: ${parsed.amount}`);
    } catch (e: any) {
      toast.error(e.message || "AI parsing failed");
    } finally {
      setIsParsing(false);
    }
  };

  const totalIncome = transactions?.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0) || 0;
  const totalExpense = transactions?.filter(t => t.type === "expense").reduce((acc, t) => acc + t.amount, 0) || 0;
  const balance = totalIncome - totalExpense;

  const categoryData = transactions?.reduce((acc: any, t) => {
    if (t.type === "expense") {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
    }
    return acc;
  }, {}) || {};

  const chartData = Object.entries(categoryData).map(([name, value]) => ({ name, value }));

  if (isLoading) return <div className="flex justify-center p-12">Loading finances...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Finance Manager</h2>
          <p className="text-muted-foreground">AI-powered wealth tracking</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">Export PDF</Button>
          <Button className="gap-2"><Plus className="h-4 w-4" /> Manual Add</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-indigo-600 text-white border-none shadow-lg">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <p className="text-indigo-100 text-sm font-medium">Total Balance</p>
              <Wallet className="h-5 w-5 opacity-80" />
            </div>
            <h3 className="text-3xl font-bold">${balance.toLocaleString()}</h3>
            <div className="mt-4 flex items-center gap-2 text-xs text-indigo-100">
              <TrendingUp className="h-3 w-3" />
              <span>+2.5% from last month</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <p className="text-muted-foreground text-sm font-medium">Monthly Income</p>
              <TrendingUp className="h-5 w-5 text-emerald-500" />
            </div>
            <h3 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">${totalIncome.toLocaleString()}</h3>
          </CardContent>
        </Card>
        <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <p className="text-muted-foreground text-sm font-medium">Monthly Expenses</p>
              <TrendingDown className="h-5 w-5 text-rose-500" />
            </div>
            <h3 className="text-3xl font-bold text-rose-600 dark:text-rose-400">${totalExpense.toLocaleString()}</h3>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">AI Quick Add</CardTitle>
              <Sparkles className="h-5 w-5 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <Input 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="e.g. 'Ate sushi for 50' or 'Received salary 5000'"
                  className="flex-1"
                  onKeyDown={(e) => e.key === "Enter" && handleQuickAdd()}
                />
                <Button 
                  onClick={handleQuickAdd} 
                  disabled={isParsing || !inputText}
                  className="gap-2"
                >
                  {isParsing && <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                  Parse & Add
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Try: "Uber to airport 30" or "Freelance payment 1200"
              </p>
            </CardContent>
          </Card>

          <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <AnimatePresence>
                  {transactions?.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      No transactions yet. Start logging!
                    </div>
                  )}
                  {transactions?.map((t) => (
                    <motion.div 
                      key={t.id} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          t.type === "income" ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                        )}>
                          {t.type === "income" ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{t.note || t.category}</p>
                          <p className="text-xs text-muted-foreground">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className={cn(
                        "text-sm font-bold",
                        t.type === "income" ? "text-emerald-600" : "text-rose-600"
                      )}>
                        {t.type === "income" ? "+" : "-"}${t.amount.toLocaleString()}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <PieChart className="h-5 w-5" /> Spending by Category
              </CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPie>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </RechartsPie>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
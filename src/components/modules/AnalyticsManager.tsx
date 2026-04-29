"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Brain, Wallet, CheckCircle, Activity, Sparkles } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import { motion, AnimatePresence } from "framer-motion";

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444"];

export default function AnalyticsManager() {
  const { data: stats, isLoading } = useAnalytics();

  if (isLoading) return <div className="flex justify-center p-12">Calculating your life balance...</div>;

  const balanceData = [
    { name: "Productivity", value: stats?.taskCompletionRate || 0 },
    { name: "Consistency", value: stats?.habitConsistency || 0 },
    { name: "Financials", value: stats?.savingsRate || 0 },
    { name: "Focus", value: Math.min((stats?.totalFocusHours / 100) * 100, 100) || 0 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Life Balance Analytics</h2>
          <p className="text-muted-foreground">Data-driven insights into your personal growth</p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-indigo-600 to-purple-600">
          <Sparkles className="h-4 w-4" /> Generate AI Report
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Life Balance Wheel */}
        <Card className="lg:col-span-1 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Activity className="h-5 w-5 text-indigo-500" /> Balance Wheel
            </CardTitle>
          </CardHeader>
          <CardContent className="h-80 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={balanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {balanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </RechartsPie>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold">
                {Math.round((balanceData.reduce((a, b) => a + b.value, 0) / 4))}%
              </span>
              <span className="text-[10px] text-muted-foreground uppercase font-semibold">Overall</span>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Metrics */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <MetricCard 
            title="Productivity" 
            value={`${Math.round(stats?.taskCompletionRate || 0)}%`} 
            icon={<CheckCircle className="h-5 w-5 text-indigo-500" />}
            desc="Task completion rate"
            trend="+5% from last week"
          />
          <MetricCard 
            title="Consistency" 
            value={`${Math.round(stats?.habitConsistency || 0)}%`} 
            icon={<Activity className="h-5 w-5 text-emerald-500" />}
            desc="30-day habit adherence"
            trend="+12% from last week"
          />
          <MetricCard 
            title="Financial Health" 
            value={`${Math.round(stats?.savingsRate || 0)}%`} 
            icon={<Wallet className="h-5 w-5 text-amber-500" />}
            desc="Income vs Expenses"
            trend="-2% from last week"
          />
          <MetricCard 
            title="Deep Work" 
            value={`${stats?.totalFocusHours.toFixed(1)}h`} 
            icon={<Brain className="h-5 w-5 text-rose-500" />}
            desc="Total focus hours logged"
            trend="+1.5h from last week"
          />
        </div>
      </div>

      <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-500" /> AI Life Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800">
            <p className="text-sm leading-relaxed text-indigo-900 dark:text-indigo-300">
              "Your productivity is peaking, but your financial savings rate has dipped. Consider reviewing your 'Shopping' category in Finance. Your consistency in habits is excellent—you're on track to reach the <span className="font-bold">Champion</span> rank!"
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ title, value, icon, desc, trend }: any) {
  return (
    <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800">
            {icon}
          </div>
          <Badge variant="secondary" className="text-[10px] text-emerald-600 bg-emerald-50 border-emerald-100">
            {trend}
          </Badge>
        </div>
        <h3 className="text-3xl font-bold">{value}</h3>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  );
}
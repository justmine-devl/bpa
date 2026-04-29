"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSettings } from "@/hooks/useSettings";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, Bell, Moon, Globe, Download } from "lucide-react";

export default function SettingsManager() {
  const { settings, isLoading, updateSettings } = useSettings();
  const [localSettings, setLocalSettings] = useState<any>(null);

  React.useEffect(() => {
    if (settings) setLocalSettings(settings);
  }, [settings]);

  const handleSave = async () => {
    try {
      await updateSettings(localSettings);
    } catch (e) {
      console.error("Failed to save settings");
    }
  };

  if (isLoading) return <div className="flex justify-center p-12">Loading preferences...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Settings</h2>
          <p className="text-muted-foreground">Customize your LifeOS experience</p>
        </div>
        <Button onClick={handleSave} className="gap-2">
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">General</h3>
          <div className="space-y-2">
            <Button variant="ghost" className="w-full justify-start gap-2 text-sm">
              <SettingsIcon className="h-4 w-4" /> Profile Settings
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2 text-sm">
              <Globe className="h-4 w-4" /> Language & Region
            </Button>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Moon className="h-5 w-5" /> Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Theme Mode</Label>
                  <p className="text-xs text-muted-foreground">Set the visual theme of the application</p>
                </div>
                <Select 
                  value={localSettings?.theme} 
                  onValueChange={(val) => setLocalSettings({...localSettings, theme: val})}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Theme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Bell className="h-5 w-5" /> Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Push Notifications</Label>
                  <p className="text-xs text-muted-foreground">Get notified about upcoming events and habits</p>
                </div>
                <Switch 
                  checked={localSettings?.notifications} 
                  onCheckedChange={(val) => setLocalSettings({...localSettings, notifications: val})}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Download className="h-5 w-5" /> Data Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-4">
                <p className="text-sm text-muted-foreground">
                  Your data is encrypted and stored securely. You can export all your information at any time.
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" className="gap-2 text-sm">
                    <Download className="h-4 w-4" /> Export JSON
                  </Button>
                  <Button variant="outline" className="gap-2 text-sm text-rose-500 hover:text-rose-600 hover:bg-rose-50 border-rose-200">
                    Delete Account
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
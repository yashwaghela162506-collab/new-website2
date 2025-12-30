import { useState } from "react";
import { format } from "date-fns";
import { Key, Copy, RotateCcw, Trash2, Eye, EyeOff, MoreVertical, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import type { ApiKey } from "@shared/schema";

interface ApiKeyCardProps {
  apiKey: ApiKey;
  onRotate: (id: string) => Promise<void>;
  onRevoke: (id: string) => Promise<void>;
}

export function ApiKeyCard({ apiKey, onRotate, onRevoke }: ApiKeyCardProps) {
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showRevokeDialog, setShowRevokeDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const maskedKey = `${apiKey.prefix}${"*".repeat(32)}`;
  const displayKey = showKey ? `${apiKey.prefix}...` : maskedKey;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`${apiKey.prefix}...`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Copied!",
      description: "API key prefix copied to clipboard",
    });
  };

  const handleRotate = async () => {
    setIsLoading(true);
    try {
      await onRotate(apiKey.id);
      toast({
        title: "Key rotated",
        description: "A new API key has been generated",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to rotate API key",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRevoke = async () => {
    setIsLoading(true);
    try {
      await onRevoke(apiKey.id);
      toast({
        title: "Key revoked",
        description: "The API key has been revoked",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to revoke API key",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setShowRevokeDialog(false);
    }
  };

  return (
    <>
      <Card data-testid={`card-api-key-${apiKey.id}`}>
        <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-accent/10">
              <Key className="h-4 w-4 text-accent" />
            </div>
            <div>
              <CardTitle className="text-base">{apiKey.label}</CardTitle>
              <p className="text-xs text-muted-foreground">
                Created {format(new Date(apiKey.createdAt), "MMM d, yyyy")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={apiKey.status === "active" ? "default" : "secondary"}
            >
              {apiKey.status}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleRotate} disabled={isLoading}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Rotate Key
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => setShowRevokeDialog(true)}
                  className="text-destructive"
                  disabled={isLoading}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Revoke Key
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 p-3 bg-muted rounded-lg font-mono text-sm">
            <span className="flex-1 truncate">{displayKey}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowKey(!showKey)}
            >
              {showKey ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </Button>
            <Button variant="ghost" size="icon" onClick={handleCopy}>
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
          {apiKey.lastUsedAt && (
            <p className="text-xs text-muted-foreground mt-2">
              Last used: {format(new Date(apiKey.lastUsedAt), "MMM d, yyyy 'at' h:mm a")}
            </p>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={showRevokeDialog} onOpenChange={setShowRevokeDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke API Key</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to revoke this API key? This action cannot
              be undone and any applications using this key will stop working.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRevoke}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Revoke Key
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

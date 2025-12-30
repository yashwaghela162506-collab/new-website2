import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Bot, Send, Plus, Trash2, MessageSquare, Loader2, Sparkles, TrendingUp } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import type { Conversation, Message } from "@shared/schema";

interface ConversationWithMessages extends Conversation {
  messages?: Message[];
}

export default function AIAssistantPage() {
  const { toast } = useToast();
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [streamingMessage, setStreamingMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { data: conversations = [], isLoading: conversationsLoading } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations"],
  });

  const { data: currentConversation, isLoading: messagesLoading } = useQuery<ConversationWithMessages>({
    queryKey: ["/api/conversations", selectedConversation],
    enabled: !!selectedConversation,
  });

  const createConversationMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/conversations", { title: "New Chat" });
      return res.json();
    },
    onSuccess: (data: Conversation) => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setSelectedConversation(data.id);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create conversation",
        variant: "destructive",
      });
    },
  });

  const deleteConversationMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/conversations/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      if (selectedConversation) {
        setSelectedConversation(null);
      }
      toast({
        title: "Deleted",
        description: "Conversation deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete conversation",
        variant: "destructive",
      });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentConversation?.messages, streamingMessage]);

  const sendMessage = async () => {
    if (!message.trim() || !selectedConversation || isStreaming) return;

    const userMessage = message;
    setMessage("");
    setIsStreaming(true);
    setStreamingMessage("");

    try {
      const response = await fetch(`/api/conversations/${selectedConversation}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: userMessage }),
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        let fullMessage = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) {
                  fullMessage += data.content;
                  setStreamingMessage(fullMessage);
                }
                if (data.done) {
                  queryClient.invalidateQueries({ queryKey: ["/api/conversations", selectedConversation] });
                  queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
                }
              } catch (e) {
              }
            }
          }
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsStreaming(false);
      setStreamingMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sidebarStyle: Record<string, string> = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  const messages = currentConversation?.messages || [];

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full">
        <DashboardSidebar variant="client" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-border bg-card">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-xl font-semibold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Quant Systems Architect
                </h1>
                <p className="text-sm text-muted-foreground">
                  AI-powered trading systems expert
                </p>
              </div>
            </div>
            <ThemeToggle />
          </header>

          <div className="flex flex-1 overflow-hidden">
            <div className="w-72 border-r border-border bg-card/50 flex flex-col">
              <div className="p-4 border-b border-border">
                <Button
                  onClick={() => createConversationMutation.mutate()}
                  disabled={createConversationMutation.isPending}
                  className="w-full"
                  data-testid="button-new-conversation"
                >
                  {createConversationMutation.isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="mr-2 h-4 w-4" />
                  )}
                  New Conversation
                </Button>
              </div>

              <ScrollArea className="flex-1">
                <div className="p-2 space-y-1">
                  {conversationsLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : conversations.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground text-sm">
                      No conversations yet
                    </div>
                  ) : (
                    conversations.map((conv) => (
                      <div
                        key={conv.id}
                        className={`group flex items-center gap-2 p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedConversation === conv.id
                            ? "bg-primary/10 border border-primary/20"
                            : "hover-elevate"
                        }`}
                        onClick={() => setSelectedConversation(conv.id)}
                        data-testid={`conversation-${conv.id}`}
                      >
                        <MessageSquare className="h-4 w-4 shrink-0 text-muted-foreground" />
                        <span className="flex-1 truncate text-sm">{conv.title}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteConversationMutation.mutate(conv.id);
                          }}
                          data-testid={`button-delete-conversation-${conv.id}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </div>

            <div className="flex-1 flex flex-col bg-background">
              {!selectedConversation ? (
                <div className="flex-1 flex items-center justify-center">
                  <Card className="max-w-lg mx-auto">
                    <CardHeader className="text-center">
                      <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <Bot className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle>Quant Systems Architect</CardTitle>
                      <CardDescription className="text-base">
                        Your AI expert for quantitative trading systems, algorithmic trading, 
                        and financial technology solutions.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex flex-wrap gap-2 justify-center">
                        <Badge variant="secondary">Trading Algorithms</Badge>
                        <Badge variant="secondary">Risk Management</Badge>
                        <Badge variant="secondary">Market Analysis</Badge>
                        <Badge variant="secondary">System Architecture</Badge>
                      </div>
                      <Button
                        onClick={() => createConversationMutation.mutate()}
                        disabled={createConversationMutation.isPending}
                        className="w-full"
                        data-testid="button-start-conversation"
                      >
                        {createConversationMutation.isPending ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        Start a Conversation
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <>
                  <ScrollArea className="flex-1 p-4">
                    <div className="max-w-3xl mx-auto space-y-4">
                      {messagesLoading ? (
                        <div className="flex items-center justify-center py-8">
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      ) : messages.length === 0 && !streamingMessage ? (
                        <div className="text-center py-12 text-muted-foreground">
                          <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>Start a conversation with the Quant Systems Architect</p>
                          <p className="text-sm mt-2">
                            Ask about trading strategies, system design, or technical implementation
                          </p>
                        </div>
                      ) : (
                        messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
                            data-testid={`message-${msg.id}`}
                          >
                            {msg.role === "assistant" && (
                              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 ring-1 ring-primary/20">
                                <TrendingUp className="h-4 w-4 text-primary" />
                              </div>
                            )}
                            <div
                              className={`rounded-xl max-w-[85%] ${
                                msg.role === "user"
                                  ? "bg-primary text-primary-foreground px-4 py-3"
                                  : "bg-card border border-border shadow-sm px-5 py-4"
                              }`}
                            >
                              {msg.role === "user" ? (
                                <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                              ) : (
                                <MarkdownRenderer content={msg.content} className="text-sm text-foreground" />
                              )}
                            </div>
                          </div>
                        ))
                      )}

                      {streamingMessage && (
                        <div className="flex gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 ring-1 ring-primary/20">
                            <TrendingUp className="h-4 w-4 text-primary" />
                          </div>
                          <div className="rounded-xl max-w-[85%] bg-card border border-border shadow-sm px-5 py-4">
                            <MarkdownRenderer content={streamingMessage} className="text-sm text-foreground" />
                          </div>
                        </div>
                      )}

                      {isStreaming && !streamingMessage && (
                        <div className="flex gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 ring-1 ring-primary/20 animate-pulse">
                            <TrendingUp className="h-4 w-4 text-primary" />
                          </div>
                          <div className="rounded-xl bg-card border border-border shadow-sm px-5 py-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              <span>Analyzing market data...</span>
                            </div>
                          </div>
                        </div>
                      )}

                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>

                  <div className="p-4 border-t border-border bg-card">
                    <div className="max-w-3xl mx-auto flex gap-2">
                      <Textarea
                        ref={textareaRef}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask about trading systems, algorithms, or technical architecture..."
                        className="min-h-[60px] resize-none"
                        disabled={isStreaming}
                        data-testid="input-message"
                      />
                      <Button
                        onClick={sendMessage}
                        disabled={!message.trim() || isStreaming}
                        size="icon"
                        className="h-[60px] w-[60px]"
                        data-testid="button-send-message"
                      >
                        {isStreaming ? (
                          <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                          <Send className="h-5 w-5" />
                        )}
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}

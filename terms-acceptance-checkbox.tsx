import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";

interface TermsAcceptanceCheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function TermsAcceptanceCheckbox({
  checked,
  onCheckedChange,
  disabled = false,
  className = "",
}: TermsAcceptanceCheckboxProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
        <p className="text-sm text-muted-foreground mb-2">
          <strong>Important:</strong> By checking this box, you acknowledge that you have read and agree to our policies, including:
        </p>
        <ul className="text-xs text-muted-foreground space-y-1 ml-4 list-disc">
          <li>All sales are final - <strong>NO REFUNDS</strong> under any circumstances</li>
          <li>All AI/ML trading signals are for educational purposes only and do not constitute investment advice</li>
          <li>You are solely responsible for your own risk management and trading decisions</li>
          <li>We are not liable for any trading losses or financial damages</li>
        </ul>
      </div>
      
      <div className="flex items-start space-x-3">
        <Checkbox
          id="terms-acceptance"
          checked={checked}
          onCheckedChange={(value) => onCheckedChange(value === true)}
          disabled={disabled}
          data-testid="checkbox-terms-acceptance"
          className="mt-1"
        />
        <Label
          htmlFor="terms-acceptance"
          className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
        >
          I have read, understood, and agree to the{" "}
          <Link href="/terms" className="text-accent hover:underline" target="_blank">
            Terms of Service
          </Link>
          ,{" "}
          <Link href="/privacy" className="text-accent hover:underline" target="_blank">
            Privacy Policy
          </Link>
          , and{" "}
          <Link href="/compliance" className="text-accent hover:underline" target="_blank">
            Compliance Information
          </Link>
          . I acknowledge that all purchases are final and non-refundable, and that AI/ML trading services are provided for educational purposes only with no guarantee of results.
        </Label>
      </div>
    </div>
  );
}

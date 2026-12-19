"use client";

import * as React from "react";
import { Icon, type IconName } from "../icons";

type Size = "s" | "m" | "l";
type State = "enabled" | "hover" | "focus" | "pressed" | "disabled";
type Variant = "filled" | "tonal" | "outlined" | "text";

function cx(...values: Array<string | false | null | undefined>) {
	return values.filter(Boolean).join(" ");
}

function stateClass(state?: State) {
	return state && state !== "enabled" ? `ds-state-${state}` : "";
}

function getChecked(value: boolean | "checked" | "unchecked" | "indeterminate" | undefined) {
	return value === true || value === "checked" || value === "indeterminate";
}

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size"> {
	variant?: Variant;
	size?: Size;
	state?: State;
	label?: React.ReactNode;
	"icon-leading"?: React.ReactNode;
	"icon-trailing"?: React.ReactNode;
}

export function Button({
	variant = "filled",
	size = "m",
	state,
	label = "Button",
	"icon-leading": iconLeading,
	"icon-trailing": iconTrailing,
	className,
	children,
	disabled,
	...props
}: ButtonProps) {
	return (
		<button
			{...props}
			disabled={disabled || state === "disabled"}
			className={cx("ds-button", `ds-button--${variant}`, `ds-button--${size}`, size === "s" ? "type-label-medium" : size === "l" ? "type-title-medium" : "type-label-large", Boolean(iconLeading) && "has-icon-leading", Boolean(iconTrailing) && "has-icon-trailing", stateClass(state ?? (disabled ? "disabled" : undefined)), className)}
		>
			{iconLeading ? <span className="ds-button__icon" aria-hidden="true">{iconLeading}</span> : null}
			<span className="ds-button__label">{children ?? label}</span>
			{iconTrailing ? <span className="ds-button__icon" aria-hidden="true">{iconTrailing}</span> : null}
		</button>
	);
}

export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size"> {
	variant?: "standard" | "filled" | "tonal" | "outlined";
	size?: Size;
	state?: State;
	icon: React.ReactNode;
}

export function IconButton({
	variant = "standard",
	size = "m",
	state,
	icon,
	className,
	...props
}: IconButtonProps) {
	return (
		<button {...props} type={props.type ?? "button"} disabled={props.disabled || state === "disabled"} className={cx("ds-icon-button", `ds-icon-button--${variant}`, `ds-icon-button--${size}`, stateClass(state ?? (props.disabled ? "disabled" : undefined)), className)}>
			{icon}
		</button>
	);
}

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
	variant?: "elevated" | "filled" | "outlined";
	interactive?: boolean;
	state?: State;
	href?: string;
}

export function Card({ variant = "outlined", interactive = false, state, href, className, children, onKeyDown, ...props }: CardProps) {
	const disabled = state === "disabled";
	const classes = cx("ds-card", `ds-card--${variant}`, interactive && "ds-card--interactive", stateClass(state), className);
	if (href) return <a {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)} href={href} aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : props.tabIndex} className={classes}>{children}</a>;
	if (!interactive) return <div {...props} className={classes}>{children}</div>;
	return <div {...props} role="button" aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : props.tabIndex ?? 0} className={classes} onKeyDown={(event) => { onKeyDown?.(event); if (!disabled && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); event.currentTarget.click(); } }}>{children}</div>;
}

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
	variant?: "filled" | "outlined";
	state?: "enabled" | "hover" | "focus" | "error" | "disabled";
	"text-configuration"?: "label" | "input-text";
	label?: string;
	"supporting-text"?: string;
	"icon-leading"?: React.ReactNode;
	"icon-trailing"?: React.ReactNode;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
	{
		variant = "outlined",
		state,
		"text-configuration": textConfiguration = "label",
		label = "Label",
		"supporting-text": supportingText,
		"icon-leading": iconLeading,
		"icon-trailing": iconTrailing,
		id,
		value,
	defaultValue,
	className,
	disabled,
	...inputProps
	},
	ref,
) {
	const fieldId = id ?? React.useId();
	const helpId = supportingText ? `${fieldId}-supporting` : undefined;
	const describedBy = [inputProps["aria-describedby"], helpId].filter(Boolean).join(" ") || undefined;
	const [uncontrolledHasValue, setUncontrolledHasValue] = React.useState(false);
	const hasValue = value !== undefined ? String(value).length > 0 : String(defaultValue ?? "").length > 0 || uncontrolledHasValue;
	const [focused, setFocused] = React.useState(false);
	const floating = hasValue || textConfiguration === "input-text" || focused || state === "focus";
	const fieldState = state ?? (disabled ? "disabled" : "enabled");
	const error = state === "error";
	return (
		<div className={cx("ds-field", `ds-field--${variant}`, `ds-field--${fieldState}`, className)} data-floating={floating || undefined}>
			<div className="ds-field__container">
				{iconLeading ? <span className="ds-field__leading" aria-hidden="true">{iconLeading}</span> : null}
				<label className={cx("ds-field__label", floating ? "type-label-small" : "type-body-large")} htmlFor={fieldId}>{label}</label>
				<input
					{...inputProps}
					ref={ref}
					id={fieldId}
					value={value}
					defaultValue={defaultValue}
					disabled={disabled || state === "disabled"}
					aria-invalid={error || inputProps["aria-invalid"]}
					aria-describedby={describedBy}
					className="ds-field__input type-body-large"
					onFocus={(event) => { setFocused(true); inputProps.onFocus?.(event); }}
					onBlur={(event) => { setFocused(false); inputProps.onBlur?.(event); }}
					onChange={(event) => { if (value === undefined) setUncontrolledHasValue(event.currentTarget.value.length > 0); inputProps.onChange?.(event); }}
				/>
				{iconTrailing || error ? <span className={cx("ds-field__trailing", error && "ds-field__trailing--error")}>{iconTrailing ?? <Icon name="error" size="m" aria-label="Error" />}</span> : null}
			</div>
			{supportingText ? <div id={helpId} className={cx("ds-field__support", "type-body-small", error && "ds-field__support--error")} role={error ? "alert" : undefined}>{supportingText}</div> : null}
		</div>
	);
});

export interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
	variant?: "filled" | "outlined";
	state?: "enabled" | "hover" | "focus" | "error" | "disabled";
	"text-configuration"?: "label" | "input-text";
	label?: string;
	"supporting-text"?: string;
	counter?: boolean;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
	{ variant = "outlined", state, "text-configuration": textConfiguration = "label", label = "Label", "supporting-text": supportingText, counter = false, rows = 4, id, value, defaultValue, maxLength, disabled, className, ...props },
	ref,
) {
	const areaId = id ?? React.useId();
	const [uncontrolledHasValue, setUncontrolledHasValue] = React.useState(false);
	const hasValue = value !== undefined ? String(value).length > 0 : String(defaultValue ?? "").length > 0 || uncontrolledHasValue;
	const [focused, setFocused] = React.useState(false);
	const initialLength = String(value ?? defaultValue ?? "").length;
	const [currentLength, setCurrentLength] = React.useState(initialLength);
	const [announcedRemaining, setAnnouncedRemaining] = React.useState(maxLength === undefined ? 0 : maxLength - initialLength);
	const floating = hasValue || textConfiguration === "input-text" || focused || state === "focus";
	const fieldState = state ?? (disabled ? "disabled" : "enabled");
	const error = state === "error";
	const supportRowId = supportingText || counter && maxLength ? `${areaId}-supporting` : undefined;
	const describedBy = [props["aria-describedby"], supportRowId].filter(Boolean).join(" ") || undefined;
	const remaining = maxLength === undefined ? 0 : Math.max(0, maxLength - (value === undefined ? currentLength : String(value ?? "").length));
	return (
		<div className={cx("ds-field ds-field--area", `ds-field--${variant}`, `ds-field--${fieldState}`, className)} data-floating={floating || undefined}>
			<div className="ds-field__container">
				<label className={cx("ds-field__label", floating ? "type-label-small" : "type-body-large")} htmlFor={areaId}>{label}</label>
				<textarea {...props} ref={ref} id={areaId} value={value} defaultValue={defaultValue} maxLength={maxLength} rows={rows} style={{ ...props.style, minHeight: `calc(${rows}lh + var(--space-8))` }} disabled={disabled || state === "disabled"} aria-invalid={error || props["aria-invalid"]} aria-describedby={describedBy} className="ds-field__input type-body-large" onFocus={(event) => { setFocused(true); props.onFocus?.(event); }} onBlur={(event) => { setFocused(false); if (counter && maxLength) setAnnouncedRemaining(Math.max(0, maxLength - event.currentTarget.value.length)); props.onBlur?.(event); }} onChange={(event) => { if (value === undefined) { setUncontrolledHasValue(event.currentTarget.value.length > 0); setCurrentLength(event.currentTarget.value.length); } else setCurrentLength(event.currentTarget.value.length); props.onChange?.(event); }} />
			</div>
			{supportingText || counter && maxLength ? <div id={supportRowId} className={cx("ds-field__support-row", "type-body-small", error && "ds-field__support--error")}>
				{supportingText ? <span role={error ? "alert" : undefined}>{supportingText}</span> : <span />}
				{counter && maxLength ? <><span aria-hidden="true">{remaining} characters left</span><span className="ds-visually-hidden" aria-live="polite">{announcedRemaining} characters left</span></> : null}
			</div> : null}
		</div>
	);
});

type CheckValue = boolean | "checked" | "unchecked" | "indeterminate";
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "checked" | "defaultChecked"> {
	checked?: CheckValue;
	defaultChecked?: CheckValue;
	state?: "enabled" | "hover" | "focus" | "pressed" | "disabled" | "error";
	icon?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
	{ checked, defaultChecked, state, icon, className, disabled, onChange, ...props },
	ref,
) {
	const indeterminate = checked === "indeterminate" || defaultChecked === "indeterminate";
	const isChecked = getChecked(checked ?? defaultChecked);
	return (
		<span className={cx("ds-check", `ds-check--${state ?? (disabled ? "disabled" : "enabled")}`, isChecked && "is-checked", indeterminate && "is-indeterminate", className)}>
			<input {...props} ref={ref} type="checkbox" className="ds-check__native" checked={checked === undefined ? undefined : isChecked} defaultChecked={checked === undefined ? getChecked(defaultChecked) : undefined} disabled={disabled || state === "disabled"} aria-checked={indeterminate ? "mixed" : undefined} onChange={onChange} />
			<span className="ds-check__box" aria-hidden="true">{icon ?? (indeterminate ? <Icon name="remove" size="s" /> : isChecked ? <Icon name="check" size="s" /> : null)}</span>
		</span>
	);
});

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "checked" | "defaultChecked"> {
	checked?: boolean | "checked" | "unchecked";
	defaultChecked?: boolean | "checked" | "unchecked";
	state?: "enabled" | "hover" | "focus" | "pressed" | "disabled" | "error";
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(function Radio({ checked, defaultChecked, state, className, disabled, ...props }, ref) {
	const isChecked = getChecked(checked ?? defaultChecked);
	return <span className={cx("ds-radio", `ds-radio--${state ?? (disabled ? "disabled" : "enabled")}`, isChecked && "is-checked", className)}>
		<input {...props} ref={ref} type="radio" className="ds-radio__native" checked={checked === undefined ? undefined : isChecked} defaultChecked={checked === undefined ? getChecked(defaultChecked) : undefined} disabled={disabled || state === "disabled"} />
		<span className="ds-radio__outer" aria-hidden="true"><span className="ds-radio__dot" /></span>
	</span>;
});

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "checked" | "defaultChecked"> {
	checked?: boolean | "checked" | "unchecked";
	defaultChecked?: boolean | "checked" | "unchecked";
	state?: State;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(function Switch({ checked, defaultChecked, state, className, disabled, ...props }, ref) {
	const isChecked = getChecked(checked ?? defaultChecked);
	return <span className={cx("ds-switch", `ds-switch--${state ?? (disabled ? "disabled" : "enabled")}`, isChecked && "is-checked", className)}>
		<input {...props} ref={ref} type="checkbox" role="switch" className="ds-switch__native" checked={checked === undefined ? undefined : isChecked} defaultChecked={checked === undefined ? getChecked(defaultChecked) : undefined} disabled={disabled || state === "disabled"} />
		<span className="ds-switch__track" aria-hidden="true"><span className="ds-switch__thumb" /></span>
	</span>;
});

export interface LabeledControlProps {
	control?: "checkbox" | "radio" | "switch";
	position?: "leading" | "trailing";
	label: React.ReactNode;
	"supporting-text"?: React.ReactNode;
	state?: "enabled" | "error" | "disabled";
	checked?: CheckValue;
	name?: string;
	value?: string;
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

export function LabeledControl({ control = "checkbox", position = control === "switch" ? "trailing" : "leading", label, "supporting-text": supportingText, state = "enabled", ...controlProps }: LabeledControlProps) {
	const renderControl = () => {
		if (control === "checkbox") return <Checkbox {...controlProps} state={state} />;
		if (control === "radio") return <Radio {...controlProps} checked={controlProps.checked === "indeterminate" ? false : controlProps.checked} state={state} />;
		return <Switch {...controlProps} checked={controlProps.checked === "indeterminate" ? false : controlProps.checked} state={state === "error" ? "enabled" : state} />;
	};
	return <label className={cx("ds-labeled-control", `ds-labeled-control--${position}`, `ds-labeled-control--${state}`)}>
		{position === "leading" ? renderControl() : null}
		<span className="ds-labeled-control__text"><span className="ds-labeled-control__label">{label}</span>{supportingText ? <span className="ds-labeled-control__support">{supportingText}</span> : null}</span>
		{position === "trailing" ? renderControl() : null}
	</label>;
}

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
	orientation?: "horizontal" | "vertical";
	inset?: boolean;
	decorative?: boolean;
}

export function Divider({ orientation = "horizontal", inset = false, decorative = true, className, ...props }: DividerProps) {
	if (orientation === "vertical") return <span {...(props as React.HTMLAttributes<HTMLSpanElement>)} className={cx("ds-divider ds-divider--vertical", className)} role={decorative ? undefined : "separator"} aria-orientation="vertical" />;
	return <hr {...props} className={cx("ds-divider", inset && "ds-divider--inset", className)} role={decorative ? undefined : "separator"} aria-hidden={decorative || undefined} />;
}

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
	tone?: "neutral" | "primary" | "success" | "warning" | "error" | "info";
	label?: React.ReactNode;
	"icon-leading"?: React.ReactNode;
}

export function Tag({ tone = "neutral", label = "Tag", "icon-leading": iconLeading, className, children, ...props }: TagProps) {
	return <span {...props} className={cx("ds-tag", `ds-tag--${tone}`, "type-label-medium", className)}>{iconLeading ? <span aria-hidden="true">{iconLeading === true ? <span className="ds-tag__dot" /> : iconLeading}</span> : null}{children ?? label}</span>;
}

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
	type?: "dot" | "count";
	value?: number;
	tone?: "error" | "primary";
	children?: React.ReactNode;
}

export function Badge({ type = "count", value = 1, tone = "error", children, className, ...props }: BadgeProps) {
	const badge = <span {...props} className={cx("ds-badge", `ds-badge--${tone}`, `ds-badge--${type}`, "type-label-small", className)} aria-hidden={props["aria-label"] ? undefined : true}>{type === "count" ? (value > 99 ? "99+" : value) : null}</span>;
	return children ? <span className="ds-badge-host">{children}{badge}</span> : badge;
}

export interface ChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size"> {
	selected?: boolean;
	state?: State;
	label?: React.ReactNode;
	"icon-leading"?: React.ReactNode;
	"icon-trailing"?: React.ReactNode;
	"on-remove"?: () => void;
	"dismiss-label"?: string;
}

export function Chip({ selected = false, state, label = "Chip", "icon-leading": iconLeading, "icon-trailing": iconTrailing, "on-remove": onRemove, "dismiss-label": dismissLabel = "Remove item", disabled, className, children, ...props }: ChipProps) {
	const leading = iconLeading ?? (selected ? <Icon name="check" size="s" /> : undefined);
	const chipState = state ?? (disabled ? "disabled" : "enabled");
	const chip = <button {...props} type={props.type ?? "button"} disabled={disabled || chipState === "disabled"} aria-pressed={selected} className={cx("ds-chip", selected && "is-selected", `ds-chip--${chipState}`, stateClass(chipState), "type-label-large", className)}>
		{leading ? <span className="ds-chip__icon" aria-hidden="true">{leading}</span> : null}<span>{children ?? label}</span>{iconTrailing && !onRemove ? <span className="ds-chip__icon" aria-hidden="true">{iconTrailing}</span> : null}
	</button>;
	if (!onRemove) return chip;
	return <span className="ds-chip-host">{chip}<IconButton size="s" variant="standard" aria-label={dismissLabel} icon={iconTrailing ?? <Icon name="close" size="s" />} disabled={disabled || chipState === "disabled"} onClick={(event) => { event.stopPropagation(); onRemove(); }} /></span>;
}

const alertIcons: Record<string, IconName> = { neutral: "info", info: "info", success: "check_circle", warning: "warning", error: "error" };
export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
	tone?: "neutral" | "info" | "success" | "warning" | "error";
	title?: React.ReactNode;
	description?: React.ReactNode;
	dismissible?: boolean;
	"on-dismiss"?: () => void;
	action?: React.ReactNode;
}

export function Alert({ tone = "info", title, description, dismissible = false, "on-dismiss": onDismiss, action, className, children, ...props }: AlertProps) {
	return <div {...props} className={cx("ds-alert", `ds-alert--${tone}`, "type-body-medium", className)} role={tone === "error" ? "alert" : "status"}>
		<Icon name={alertIcons[tone]} size="s" />
		<div className="ds-alert__content">{title ? <div className="ds-alert__title type-title-small">{title}</div> : null}{description || children ? <div className="ds-alert__description type-body-medium">{description ?? children}</div> : null}</div>
		{action ? <div className="ds-alert__action">{action}</div> : null}
		{dismissible ? <IconButton icon={<Icon name="close" size="s" />} size="s" variant="standard" aria-label="Dismiss notification" onClick={onDismiss} /> : null}
	</div>;
}

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> { src?: string; alt?: string; initials?: string; size?: "xs" | "s" | "m" | "l" | "xl"; content?: "image" | "initials" | "icon"; status?: "none" | "online" | "offline"; }
export function Avatar({ src, alt = "", initials, size = "m", content = src ? "image" : initials ? "initials" : "icon", status = "none", className, ...props }: AvatarProps) {
	return <span {...props} className={cx("ds-avatar", `ds-avatar--${size}`, size === "xs" ? "type-label-small" : size === "s" ? "type-label-medium" : size === "m" ? "type-title-small" : size === "l" ? "type-title-medium" : "type-headline-small", className)}>{content === "image" && src ? <img src={src} alt={alt} /> : content === "initials" && initials ? initials : <Icon name="person" size={size === "xs" || size === "s" ? "s" : size === "xl" ? "l" : size} />}{status !== "none" ? <span className={cx("ds-avatar__status", `ds-avatar__status--${status}`)} aria-label={status} /> : null}</span>;
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> { avatars: AvatarProps[]; max?: number; }
export function AvatarGroup({ avatars, max = avatars.length, className, ...props }: AvatarGroupProps) {
	const visible = avatars.slice(0, max);
	const overflow = Math.max(0, avatars.length - visible.length);
	return <div {...props} className={cx("ds-avatar-group", className)} role="group">{visible.map((avatar, index) => <Avatar key={index} {...avatar} />)}{overflow ? <span className="ds-avatar-group__overflow" aria-label={`${overflow} more people`}>+{overflow}</span> : null}</div>;
}

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> { value?: number; variant?: "linear" | "circular" | "skeleton"; size?: Size; indeterminate?: boolean; label?: string; }
export function Progress({ value = 0, variant = "linear", size = "m", indeterminate = true, label, className, ...props }: ProgressProps) {
	const normalized = Math.max(0, Math.min(100, value));
	if (variant === "skeleton") return <div {...props} className={cx("ds-skeleton", className)} aria-hidden="true" />;
	return <div {...props} className={cx("ds-progress", `ds-progress--${variant}`, `ds-progress--${size}`, indeterminate && "is-indeterminate", className)} role="progressbar" aria-label={label ?? "Progress"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={indeterminate ? undefined : normalized}><span style={{ "--ds-progress": `${normalized}%` } as React.CSSProperties} /></div>;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> { value?: string; defaultValue?: string; "on-value-change"?: (value: string) => void; variant?: "underline" | "pill" | "enclosed"; children: React.ReactNode; }
export function Tabs({ value, defaultValue, "on-value-change": onValueChange, variant = "underline", children, className, ...props }: TabsProps) {
	const tabs = React.Children.toArray(children) as React.ReactElement<TabProps>[];
	const [internalValue, setInternalValue] = React.useState(defaultValue ?? tabs[0]?.props.value);
	const selectedValue = value ?? internalValue;
	const selectValue = (next: string) => { setInternalValue(next); onValueChange?.(next); };
	return <div {...props} className={cx("ds-tabs", `ds-tabs--${variant}`, className)} role="tablist" onKeyDown={(event) => { props.onKeyDown?.(event); if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return; const enabled = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')); const current = enabled.indexOf(document.activeElement as HTMLButtonElement); const next = enabled[(current + (event.key === "ArrowRight" ? 1 : enabled.length - 1)) % enabled.length]; next?.focus(); if (next?.dataset.value) selectValue(next.dataset.value); }}>{tabs.map((tab) => React.cloneElement(tab, { key: tab.props.value, selected: tab.props.value === selectedValue, "on-tab-select": selectValue, variant }))}</div>;
}
export interface TabProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onSelect"> { value: string; selected?: boolean; "on-tab-select"?: (value: string) => void; count?: React.ReactNode; variant?: "underline" | "pill" | "enclosed"; state?: State; "icon-leading"?: React.ReactNode; }
export function Tab({ value, selected = false, "on-tab-select": onTabSelect, count, variant = "underline", state, "icon-leading": iconLeading, children, ...props }: TabProps) {
	return <button {...props} disabled={props.disabled || state === "disabled"} data-value={value} type="button" role="tab" aria-selected={selected} tabIndex={selected ? 0 : -1} className={cx("ds-tab", `ds-tab--${variant}`, selected && "is-selected", stateClass(state), "type-title-small", props.className)} onClick={(event) => { props.onClick?.(event); onTabSelect?.(value); }}>{iconLeading}<span>{children}</span>{count !== undefined ? <span className="ds-tab__count">{count}</span> : null}</button>;
}

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> { items: Array<{ label: React.ReactNode; href?: string }>; }
export function Breadcrumbs({ items, className, ...props }: BreadcrumbsProps) {
	return <nav {...props} className={cx("ds-breadcrumbs", className)} aria-label={props["aria-label"] ?? "Breadcrumb"}><ol>{items.map((item, index) => <li key={index}>{index === items.length - 1 ? <span className="type-title-small" aria-current="page">{item.label}</span> : <><a className="type-body-medium" href={item.href}>{item.label}</a><Icon name="chevron_right" size="s" aria-hidden="true" /></>}</li>)}</ol></nav>;
}

export interface DialogProps extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, "title"> { title: React.ReactNode; icon?: React.ReactNode; dismissible?: boolean; onClose?: () => void; actions?: React.ReactNode; }
export const Dialog = React.forwardRef<HTMLDialogElement, DialogProps>(function Dialog({ title, icon, dismissible = false, open = false, onClose, actions, children, className, ...props }, forwardedRef) {
	const localRef = React.useRef<HTMLDialogElement>(null);
	const titleId = React.useId();
	const bodyId = React.useId();
	React.useImperativeHandle(forwardedRef, () => localRef.current as HTMLDialogElement);
	React.useEffect(() => { const dialog = localRef.current; if (!dialog) return; if (open && !dialog.open) dialog.showModal(); else if (!open && dialog.open) dialog.close(); }, [open]);
	return <dialog {...props} ref={localRef} aria-labelledby={titleId} aria-describedby={bodyId} className={cx("ds-dialog", className)} onClose={onClose} onClick={(event) => { if (event.target === localRef.current) localRef.current?.close(); }}><header className="ds-dialog__header">{icon ? <span className="ds-dialog__icon">{icon}</span> : null}<h2 id={titleId} className="type-headline-small">{title}</h2>{dismissible ? <IconButton aria-label="Close dialog" icon={<Icon name="close" />} onClick={() => localRef.current?.close()} /> : null}</header><div id={bodyId} className="ds-dialog__body type-body-medium">{children}</div>{actions ? <footer className="ds-dialog__footer">{actions}</footer> : null}</dialog>;
});

export interface TooltipProps { text: string; placement?: "top" | "bottom" | "left" | "right"; children: React.ReactElement; }
export function Tooltip({ text, placement = "top", children }: TooltipProps) { const tooltipId = React.useId(); const describedBy = [(children.props as { "aria-describedby"?: string })["aria-describedby"], tooltipId].filter(Boolean).join(" "); return <span className="ds-tooltip-host">{React.cloneElement(children, { "aria-describedby": describedBy } as object)}<span id={tooltipId} className={cx("ds-tooltip", `ds-tooltip--${placement}`, "type-body-small")} role="tooltip">{text}</span></span>; }

export interface MenuItem { label: React.ReactNode; value: string; disabled?: boolean; selected?: boolean; state?: State; "icon-leading"?: React.ReactNode; "trailing-text"?: React.ReactNode; }
export interface MenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> { items: MenuItem[]; "on-select"?: (value: string) => void; "on-close"?: () => void; "auto-focus"?: boolean; "focus-value"?: string; }
export function Menu({ items, "on-select": onSelect, "on-close": onClose, "auto-focus": autoFocus = false, "focus-value": focusValue, className, ...props }: MenuProps) {
	const menuRef = React.useRef<HTMLDivElement>(null);
	React.useEffect(() => { if (!autoFocus && !focusValue) return; const selected = focusValue ? Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>("[data-value]:not(:disabled)") ?? []).find((button) => button.dataset.value === focusValue) : undefined; (selected ?? menuRef.current?.querySelector<HTMLButtonElement>("[role^=menuitem]:not(:disabled)"))?.focus(); }, [autoFocus, focusValue]);
	return <div {...props} ref={menuRef} className={cx("ds-menu", className)} role="menu" onKeyDown={(event) => { props.onKeyDown?.(event); if (event.key === "Escape") { onClose?.(); return; } if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return; const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]:not(:disabled)')); const current = buttons.indexOf(document.activeElement as HTMLButtonElement); const index = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (current + (event.key === "ArrowDown" ? 1 : buttons.length - 1)) % buttons.length; event.preventDefault(); buttons[index]?.focus(); }}>{items.map((item) => <button key={item.value} data-value={item.value} type="button" role={item.selected ? "menuitemradio" : "menuitem"} aria-checked={item.selected || undefined} disabled={item.disabled || item.state === "disabled"} className={cx("ds-menu__item", "type-body-large", item.selected && "is-selected", stateClass(item.state ?? (item.disabled ? "disabled" : undefined)))} onClick={() => onSelect?.(item.value)}>{item["icon-leading"] ? <span className="ds-menu__leading">{item["icon-leading"]}</span> : null}<span className="ds-menu__label">{item.label}</span>{item["trailing-text"] ? <span className="ds-menu__trailing type-label-medium">{item["trailing-text"]}</span> : null}</button>)}</div>;
}

export interface SelectOption { label: string; value: string; disabled?: boolean; }
export interface SelectProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange"> { label: string; options: SelectOption[]; variant?: "filled" | "outlined"; state?: "enabled" | "hover" | "focus" | "error" | "disabled"; open?: boolean; value?: string; defaultValue?: string; name?: string; required?: boolean; "supporting-text"?: string; "icon-leading"?: React.ReactNode; "on-value-change"?: (value: string) => void; "on-open-change"?: (open: boolean) => void; }
export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(function Select({ label, options, variant = "outlined", state = "enabled", open, value, defaultValue, name, required, "supporting-text": supportingText, "icon-leading": iconLeading, "on-value-change": onValueChange, "on-open-change": onOpenChange, id, className, disabled, onClick, onKeyDown, ...props }, ref) {
	const selectId = id ?? React.useId();
	const labelId = `${selectId}-label`;
	const valueId = `${selectId}-value`;
	const helpId = supportingText ? `${selectId}-supporting` : undefined;
	const menuId = `${selectId}-menu`;
	const triggerRef = React.useRef<HTMLButtonElement>(null);
	const rootRef = React.useRef<HTMLDivElement>(null);
	const [internalValue, setInternalValue] = React.useState(defaultValue ?? "");
	const [internalOpen, setInternalOpen] = React.useState(false);
	const selectedValue = value ?? internalValue;
	const isOpen = open ?? internalOpen;
	const selectedOption = options.find((option) => option.value === selectedValue);
	const isDisabled = Boolean(disabled || state === "disabled");
	const setOpen = (next: boolean) => { if (open === undefined) setInternalOpen(next); onOpenChange?.(next); };
	const describedBy = helpId;
	React.useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement);
	React.useEffect(() => {
		if (!isOpen) return;
		const closeOutside = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
		document.addEventListener("pointerdown", closeOutside);
		return () => document.removeEventListener("pointerdown", closeOutside);
	}, [isOpen]);
	const choose = (next: string) => { if (value === undefined) setInternalValue(next); onValueChange?.(next); setOpen(false); triggerRef.current?.focus(); };
	return <div ref={rootRef} className={cx("ds-select", `ds-select--${variant}`, `ds-select--${isDisabled ? "disabled" : isOpen && state !== "error" ? "focus" : state}`, className)} data-open={isOpen || undefined} data-floating={selectedOption || isOpen || undefined}>
		<div className="ds-select__anchor">
			<label id={labelId} htmlFor={selectId} className={cx("ds-select__label", "type-body-small", (selectedOption || isOpen) && "is-raised")}>{label}{required ? <span aria-hidden="true"> *</span> : null}</label>
			<button {...props} ref={triggerRef} id={selectId} type="button" className="ds-select__control type-body-large" disabled={isDisabled} aria-labelledby={`${labelId} ${valueId}`} aria-haspopup="menu" aria-expanded={isOpen} aria-controls={isOpen ? menuId : undefined} aria-describedby={describedBy} aria-invalid={state === "error" || props["aria-invalid"] || undefined} aria-required={required || undefined} onClick={(event) => { onClick?.(event); setOpen(!isOpen); }} onKeyDown={(event) => { onKeyDown?.(event); if (event.key === "Escape" && isOpen) { event.preventDefault(); setOpen(false); } else if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); setOpen(true); } }}>
				{iconLeading ? <span className="ds-select__leading" aria-hidden="true">{iconLeading}</span> : null}<span id={valueId} className="ds-select__value">{selectedOption?.label ?? ""}</span><Icon name="keyboard_arrow_down" size="m" className="ds-select__chevron" aria-hidden="true" />
			</button>
			{name ? <input type="hidden" name={name} value={selectedValue} readOnly required={required} disabled={isDisabled} /> : null}
			{isOpen ? <div id={menuId} className="ds-select__menu"><Menu items={options.map((option) => ({ label: option.label, value: option.value, selected: option.value === selectedValue, disabled: option.disabled }))} auto-focus={!selectedValue} focus-value={selectedValue || undefined} on-close={() => { setOpen(false); triggerRef.current?.focus(); }} on-select={choose} /></div> : null}
		</div>
		{supportingText ? <span id={helpId} className={cx("ds-field__support", "type-body-small", state === "error" && "ds-field__support--error")} role={state === "error" ? "alert" : undefined}>{supportingText}</span> : null}
	</div>;
});

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> { dismissible?: boolean; "action-label"?: string; icon?: React.ReactNode | boolean; "on-dismiss"?: () => void; "on-action"?: () => void; }
export function Toast({ dismissible = false, "action-label": actionLabel, icon, "on-dismiss": onDismiss, "on-action": onAction, children, className, ...props }: ToastProps) { return <div {...props} className={cx("ds-toast", className)} role="status">{icon ? <span aria-hidden="true">{icon === true ? <Icon name="info" /> : icon}</span> : null}<span className="ds-toast__content type-body-medium">{children}</span>{actionLabel ? <Button variant="text" size="s" className="ds-toast__action" onClick={onAction}>{actionLabel}</Button> : null}{dismissible ? <IconButton aria-label="Dismiss" icon={<Icon name="close" />} onClick={onDismiss} /> : null}</div>; }

export interface ListRowProps extends React.HTMLAttributes<HTMLDivElement> { interactive?: boolean; selected?: boolean; state?: State; headline: React.ReactNode; "supporting-text"?: React.ReactNode; leading?: React.ReactNode; trailing?: React.ReactNode; }
export function ListRow({ interactive = false, selected = false, state, headline, "supporting-text": supportingText, leading, trailing, className, onKeyDown, ...props }: ListRowProps) { const isDisabled = state === "disabled"; return <div {...props} role={interactive ? "button" : props.role} tabIndex={interactive ? (isDisabled ? -1 : props.tabIndex ?? 0) : props.tabIndex} aria-disabled={interactive ? isDisabled : undefined} aria-pressed={interactive ? selected : undefined} className={cx("ds-list-row", interactive && "ds-list-row--interactive", selected && "is-selected", stateClass(state), className)} onKeyDown={(event) => { onKeyDown?.(event); if (interactive && !isDisabled && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); event.currentTarget.click(); } }}>{leading ? <span className="ds-list-row__leading">{leading}</span> : null}<span className="ds-list-row__content"><span className="type-body-large">{headline}</span>{supportingText ? <small className="type-body-medium">{supportingText}</small> : null}</span>{trailing ? <span className="ds-list-row__trailing type-label-medium">{trailing}</span> : null}</div>; }

export interface NavigationItem { label: string; href: string; "icon-leading"?: React.ReactNode; badge?: React.ReactNode; disabled?: boolean; state?: State; }
export interface NavigationProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> { items: NavigationItem[]; active?: string; variant?: "top-bar" | "sidebar"; title?: React.ReactNode; leading?: React.ReactNode; trailing?: React.ReactNode; "section-label"?: string; }
export function Navigation({ items, active, variant = "sidebar", title, leading, trailing, "section-label": sectionLabel, className, ...props }: NavigationProps) {
	const links = items.map((item) => <a key={item.href} href={item.href} aria-current={active === item.href ? "page" : undefined} aria-disabled={item.disabled || item.state === "disabled" || undefined} tabIndex={item.disabled || item.state === "disabled" ? -1 : undefined} className={cx(active === item.href && "is-active", item.disabled && "is-disabled", stateClass(item.state), "type-label-large")}>{item["icon-leading"] ? <span aria-hidden="true">{item["icon-leading"]}</span> : null}<span>{item.label}</span>{item.badge ? <span className="ds-navigation__badge">{item.badge}</span> : null}</a>);
	if (variant === "top-bar") return <header {...(props as React.HTMLAttributes<HTMLElement>)} className={cx("ds-top-bar", className)}>{leading ? <span className="ds-top-bar__leading">{leading}</span> : null}<div className="ds-top-bar__title type-title-large">{title}</div>{trailing ? <div className="ds-top-bar__trailing">{trailing}</div> : null}</header>;
	return <nav {...props} className={cx("ds-navigation ds-navigation--sidebar", className)} aria-label={props["aria-label"] ?? "Main navigation"}>{sectionLabel ? <div className="ds-navigation__section type-label-medium">{sectionLabel}</div> : null}{links}</nav>;
}

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> { headers: React.ReactNode[]; rows: React.ReactNode[][]; caption?: string; selectable?: boolean; density?: "default" | "compact"; "selected-rows"?: number[]; "on-selection-change"?: (rows: number[]) => void; }
export function Table({ headers, rows, caption, selectable = false, density = "default", "selected-rows": selectedRows, "on-selection-change": onSelectionChange, className, ...props }: TableProps) {
	const [internalSelectedRows, setInternalSelectedRows] = React.useState<number[]>([]);
	const selected = selectedRows ?? internalSelectedRows;
	const updateSelection = (next: number[]) => { setInternalSelectedRows(next); onSelectionChange?.(next); };
	const selectAllChecked = rows.length > 0 && selected.length === rows.length;
	return <div className="ds-table-wrap"><table {...props} className={cx("ds-table", `ds-table--${density}`, className)}>{caption ? <caption>{caption}</caption> : null}<thead><tr>{selectable ? <th scope="col"><Checkbox aria-label="Select all rows" checked={selectAllChecked ? "checked" : selected.length ? "indeterminate" : "unchecked"} onChange={(event) => updateSelection(event.currentTarget.checked ? rows.map((_, index) => index) : [])} /></th> : null}{headers.map((header, index) => <th key={index} scope="col" className="type-label-medium">{header}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index} aria-selected={selectable ? selected.includes(index) : undefined}>{selectable ? <td><Checkbox aria-label={`Select row ${index + 1}`} checked={selected.includes(index)} onChange={(event) => updateSelection(event.currentTarget.checked ? [...selected, index] : selected.filter((item) => item !== index))} /></td> : null}{row.map((cell, cellIndex) => <td key={cellIndex} className={cx("type-body-medium", typeof cell === "number" && "ds-table__numeric")}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

export interface PhoneFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> { label?: string; country?: string; variant?: "filled" | "outlined"; state?: "enabled" | "hover" | "focus" | "error" | "disabled"; "supporting-text"?: string; "country-options"?: SelectOption[]; "on-country-change"?: (country: string) => void; }
export const PhoneField = React.forwardRef<HTMLInputElement, PhoneFieldProps>(function PhoneField({ label = "Phone number", country, variant = "outlined", state = "enabled", "supporting-text": supportingText, "country-options": countryOptions = [], "on-country-change": onCountryChange, id, className, disabled, ...props }, ref) {
	const fieldId = id ?? React.useId();
	const menuId = React.useId();
	const [internalCountry, setInternalCountry] = React.useState("US +1");
	const [countryMenuOpen, setCountryMenuOpen] = React.useState(false);
	const selectedCountry = country ?? internalCountry;
	const fieldState = disabled ? "disabled" : state;
	const countryItems: MenuItem[] = countryOptions.map((option) => ({ label: option.label, value: option.value }));
	return <div className={cx("ds-phone-field", `ds-phone-field--${variant}`, `ds-phone-field--${fieldState}`, className)}><label className="type-body-small" htmlFor={fieldId}>{label}</label><button className="ds-phone-field__country type-body-medium" type="button" aria-label={`Country code ${selectedCountry}`} aria-haspopup="menu" aria-expanded={countryMenuOpen} aria-controls={countryMenuOpen && countryItems.length ? menuId : undefined} onClick={() => countryItems.length && setCountryMenuOpen((open) => !open)} disabled={disabled || state === "disabled" || !countryItems.length}>{selectedCountry}<Icon name="keyboard_arrow_down" size="s" aria-hidden="true" /></button><Divider orientation="vertical" decorative /><input {...props} ref={ref} id={fieldId} className="type-body-large" type="tel" autoComplete="tel" disabled={disabled || state === "disabled"} aria-invalid={state === "error" || props["aria-invalid"]} />{supportingText ? <span className="ds-field__support type-body-small">{supportingText}</span> : null}{countryMenuOpen && countryItems.length ? <div id={menuId} className="ds-phone-field__menu"><Menu items={countryItems} auto-focus on-close={() => setCountryMenuOpen(false)} on-select={(value) => { if (country === undefined) setInternalCountry(value); onCountryChange?.(value); setCountryMenuOpen(false); }} /></div> : null}</div>;
});

export interface FileTypeIconProps extends React.HTMLAttributes<HTMLSpanElement> { type?: "pdf" | "doc" | "xls" | "ppt" | "img" | "vid" | "zip" | "code" | "generic"; size?: Size; }
export function FileTypeIcon({ type = "generic", size = "m", className, ...props }: FileTypeIconProps) { return <span {...props} className={cx("ds-file-type-icon", `ds-file-type-icon--${type}`, `ds-file-type-icon--${size}`, className)} aria-label={`${type} file`} role="img"><span className="ds-file-type-icon__fold" /><span className="ds-file-type-icon__label type-label-small">{type.toUpperCase()}</span></span>; }

"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Locale } from "@/content/site";

export function ContactForm({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [basic, setBasic] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>;
    const required = ["name", "company", "contact", "problem"];
    const nextErrors = Object.fromEntries(required.filter((key) => !values[key]?.trim()).map((key) => [key, zh ? "请填写此项" : "Please complete this field"]));
    if (Object.keys(nextErrors).length) {
      setFieldErrors(nextErrors);
      const first = event.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`);
      first?.focus();
      return;
    }
    setFieldErrors({});
    setBasic(values);
    setStep(2);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const project = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const required = ["size", "start", "budget"];
    const nextErrors = Object.fromEntries(required.filter((key) => !project[key]?.trim()).map((key) => [key, zh ? "请选择一项" : "Please select an option"]));
    if (Object.keys(nextErrors).length) {
      setFieldErrors(nextErrors);
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }
    setFieldErrors({});
    setSending(true);
    setError("");
    const params = new URLSearchParams(window.location.search);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...basic, ...project, locale, source: window.location.pathname, utm_source: params.get("utm_source"), utm_medium: params.get("utm_medium"), utm_campaign: params.get("utm_campaign") }),
      });
      if (!response.ok) throw new Error("submit");
      setDone(true);
    } catch {
      setError(zh ? "暂时无法提交，请稍后重试或直接发送邮件。" : "We could not submit this yet. Please retry or email us directly.");
    } finally {
      setSending(false);
    }
  }

  if (done) return (
    <div className="form-success" role="status">
      <span>✓</span>
      <h2>{zh ? "信息已记录" : "Your information is recorded"}</h2>
      <p>{zh ? "在正式接入邮件或 CRM 前，这是演示提交。上线配置完成后，负责人会在 1 个工作日内进行初步判断并联系你。" : "This is a demonstration submission until email or CRM delivery is configured. Once live, we will review it and respond within one business day."}</p>
      <a className="text-link" href={`/${locale}/services`}>{zh ? "了解接下来的合作流程 →" : "See how an engagement works →"}</a>
    </div>
  );

  if (step === 1) return (
    <form className="contact-form" onSubmit={next} noValidate>
      <div className="form-progress"><span>1 / 2</span><i><b /></i><em>{zh ? "基本信息" : "Basics"}</em></div>
      <label>{zh ? "姓名" : "Name"}<input name="name" autoComplete="name" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "name-error" : undefined} />{fieldErrors.name && <span className="field-error" id="name-error">{fieldErrors.name}</span>}</label>
      <label>{zh ? "公司名称" : "Company"}<input name="company" autoComplete="organization" aria-invalid={Boolean(fieldErrors.company)} aria-describedby={fieldErrors.company ? "company-error" : undefined} />{fieldErrors.company && <span className="field-error" id="company-error">{fieldErrors.company}</span>}</label>
      <label>{zh ? "电话或邮箱" : "Phone or email"}<input name="contact" autoComplete="email" aria-invalid={Boolean(fieldErrors.contact)} aria-describedby={fieldErrors.contact ? "contact-error" : undefined} />{fieldErrors.contact && <span className="field-error" id="contact-error">{fieldErrors.contact}</span>}</label>
      <label className="full">{zh ? "当前希望解决的问题" : "What workflow are you trying to improve?"}<textarea name="problem" rows={5} aria-invalid={Boolean(fieldErrors.problem)} aria-describedby={fieldErrors.problem ? "problem-error" : undefined} placeholder={zh ? "请描述当前流程、主要参与者和反复出现的问题。不需要提交敏感资料。" : "Describe the current process, who is involved and where it repeatedly breaks down. Do not include sensitive data."} />{fieldErrors.problem && <span className="field-error" id="problem-error">{fieldErrors.problem}</span>}</label>
      <button className="button full" type="submit">{zh ? "继续补充项目信息" : "Continue"}<span aria-hidden="true">→</span></button>
      <p className="form-note full">{zh ? "继续即表示你同意我们按隐私政策处理这些信息。我们不会把联系方式用于无关营销。" : "By continuing, you agree to our privacy policy. We do not use your details for unrelated marketing."}</p>
    </form>
  );

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-progress"><span>2 / 2</span><i><b className="complete" /></i><em>{zh ? "项目背景" : "Project context"}</em></div>
      <label>{zh ? "企业规模" : "Company size"}<select name="size" defaultValue="" aria-invalid={Boolean(fieldErrors.size)} aria-describedby={fieldErrors.size ? "size-error" : undefined}><option value="" disabled>{zh ? "请选择" : "Select"}</option><option>30-99</option><option>100-299</option><option>300-500</option><option>500+</option></select>{fieldErrors.size && <span className="field-error" id="size-error">{fieldErrors.size}</span>}</label>
      <label>{zh ? "预计启动时间" : "Expected start"}<select name="start" defaultValue="" aria-invalid={Boolean(fieldErrors.start)} aria-describedby={fieldErrors.start ? "start-error" : undefined}><option value="" disabled>{zh ? "请选择" : "Select"}</option><option>{zh ? "1 个月内" : "Within 1 month"}</option><option>{zh ? "1-3 个月" : "1-3 months"}</option><option>{zh ? "3-6 个月" : "3-6 months"}</option><option>{zh ? "尚未确定" : "Not decided"}</option></select>{fieldErrors.start && <span className="field-error" id="start-error">{fieldErrors.start}</span>}</label>
      <label>{zh ? "预算范围" : "Indicative budget"}<select name="budget" defaultValue="" aria-invalid={Boolean(fieldErrors.budget)} aria-describedby={fieldErrors.budget ? "budget-error" : undefined}><option value="" disabled>{zh ? "请选择" : "Select"}</option><option>{zh ? "10 万元以内" : "Under USD 15k"}</option><option>{zh ? "10-30 万元" : "USD 15k-45k"}</option><option>{zh ? "30 万元以上" : "USD 45k+"}</option><option>{zh ? "需要评估" : "Need guidance"}</option></select>{fieldErrors.budget && <span className="field-error" id="budget-error">{fieldErrors.budget}</span>}</label>
      <label>{zh ? "是否做过 AI 项目" : "Prior AI project?"}<select name="prior_ai" defaultValue="no"><option value="no">{zh ? "没有" : "No"}</option><option value="demo">{zh ? "做过 Demo" : "Demo only"}</option><option value="production">{zh ? "已有生产项目" : "In production"}</option></select></label>
      <label className="full">{zh ? "现有系统与补充说明" : "Systems and additional context"}<textarea name="systems" rows={4} placeholder={zh ? "例如 CRM、ERP、GitLab、飞书、企业微信或内部 API" : "For example CRM, ERP, GitLab, Slack, email or internal APIs"} /></label>
      {error && <p className="form-error full" role="alert">{error} <a href="mailto:contact@qingsong.ai">contact@qingsong.ai</a></p>}
      <div className="form-buttons full"><button className="button button-secondary" type="button" onClick={() => setStep(1)}>← {zh ? "返回" : "Back"}</button><button className="button" type="submit" disabled={sending}>{sending ? (zh ? "正在提交…" : "Submitting…") : (zh ? "提交诊断申请 →" : "Submit request →")}</button></div>
    </form>
  );
}

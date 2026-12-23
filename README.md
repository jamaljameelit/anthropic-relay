# anthropic-relay

جسر خفيف لتمرير طلبات Anthropic Messages API من شبكات تحجبها جغرافياً (مثل اليمن).

- نقطة النهاية بعد النشر على Vercel: `https://<project>.vercel.app/api/messages`
- متغير بيئة إلزامي: `RELAY_SECRET` — يرفض أي طلب بدون `x-relay-secret` مطابق.
- مفتاح Anthropic يُمرر في `x-api-key` ولا يُخزن على الجسر.

package com.blog.aop;

import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect// 表示这是一个切面(aop)
@Component
@Slf4j
public class RecordTimeAspect {
    @Around("execution(* com.blog.controller.*.*(..))")
    public Object recordTime(ProceedingJoinPoint joinPoint) throws Throwable {
        // 开始时间
        long start = System.currentTimeMillis();
        // 执行原始方法
        Object obj = joinPoint.proceed();
        // 结束时间
        long end = System.currentTimeMillis();
        System.out.println("方法耗时：" + (end - start));
        log.info("方法{}耗时：{}",joinPoint.getSignature(),(end - start));
        return obj;
    }
}

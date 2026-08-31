package com.blog.aop;

import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Aspect
@Order(2)
@Component
@Slf4j
public class MyAspect1 {

    @Pointcut("execution(* com.blog.controller.*.*(..))")
    private void pt(){

    }

    @Before("pt()")
    public void before(JoinPoint joinPoint) {
        log.info("before()");
//        1.获取目标对象
        Object target = joinPoint.getTarget();
        log.info("target:{}", target);
//        2.获取目标类
        String className = joinPoint.getTarget().getClass().getName();
        log.info("className:{}", className);
//        3.获取目标方法
        String methodName = joinPoint.getSignature().getName();
        log.info("methodName:{}", methodName);
//        4.获取目标方法参数
        Object[] args = joinPoint.getArgs();
        log.info("args:{}", Arrays.toString( args));
    }

    //前置通知-目标方法执行之前运行
    @Before("@annotation(com.blog.anno.LogOperation)")
    public void before() {
        log.info("MyAspect1.before()");
    }

    //环绕通知-目标方法执行之前运行
    @Around("pt()")
    public Object around(ProceedingJoinPoint pjp) throws Throwable {
        log.info("MyAspect1.around()...before");
        Object result = pjp.proceed();
        log.info("MyAspect1.around()...after");
        return result;
    }

    //后置通知-目标方法执行之后运行,无论是否出现异常都会运行
    @After("pt()")
    public void after() {
        log.info("MyAspect1.after()");
    }

    //返回后置通知-目标方法执行之后运行,出现异常不会运行
    @AfterReturning("pt()")
    public void afterThrowing() {
        log.info("MyAspect1.afterThrowing()");
    }

    //异常后置通知-目标方法执行之后运行,出现异常会运行
    @AfterThrowing("pt()")
    public void afterReturning() {
        log.info("MyAspect1.afterReturning()");
    }

}

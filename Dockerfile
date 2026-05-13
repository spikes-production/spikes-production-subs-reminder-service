FROM public.ecr.aws/lambda/nodejs:20-arm64

COPY . ${LAMBDA_TASK_ROOT}/

RUN npm install

CMD ["app.handler"]